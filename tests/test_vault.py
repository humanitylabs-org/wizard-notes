import importlib.util
import json
import os
import tempfile
import threading
import unittest
from datetime import datetime, timezone, timedelta
from pathlib import Path
from unittest.mock import patch
from urllib.request import Request, urlopen
from urllib.error import HTTPError

spec=importlib.util.spec_from_file_location('notes',Path(__file__).resolve().parents[1]/'app/server.py')
s=importlib.util.module_from_spec(spec);spec.loader.exec_module(s)

class VaultTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory(prefix='notes-',dir=os.environ.get('TMPDIR'))
        self.v=s.Vault(self.temp.name)
    def tearDown(self):self.temp.cleanup()
    def bad(self,fn,status=400):
        with self.assertRaises(s.Problem) as c:fn()
        self.assertEqual(c.exception.status,status)
    def test_seed_and_no_reseed(self):
        self.assertEqual(set(p.name for p in self.v.root.iterdir()),{'Inbox','Welcome.md'})
        self.v.delete('Welcome.md');s.Vault(self.temp.name)
        self.assertFalse((self.v.root/'Welcome.md').exists())
    def test_owner_chosen_vault_folder(self):
        with tempfile.TemporaryDirectory(prefix='notes-vault-',dir=os.environ.get('TMPDIR')) as folder:
            (Path(folder)/'Existing.md').write_text('kept',encoding='utf-8')
            data=Path(self.temp.name)/'other-data'
            v=s.Vault(data,folder)
            self.assertEqual(v.root,Path(folder))
            self.assertEqual(v.read('Existing.md')['content'],'kept')
            self.assertEqual(sorted(p.name for p in Path(folder).iterdir()),['Existing.md'])  # no seed into a real vault
            self.assertFalse((data/'vault').exists())
            v.write('New.md','x',create=True);self.assertTrue((Path(folder)/'New.md').exists())
            with self.assertRaises(SystemExit):s.Vault(data,Path(folder)/'missing')
    def test_external_empty_vault_never_seeds_or_suppresses_default_seed(self):
        with tempfile.TemporaryDirectory(prefix='notes-empty-',dir=os.environ.get('TMPDIR')) as folder:
            data=Path(self.temp.name)/'external-data'
            for _ in range(2):
                s.Vault(data,folder)
                self.assertEqual(list(Path(folder).iterdir()),[])
            default=s.Vault(data)
            self.assertEqual({p.name for p in default.root.iterdir()},{'Welcome.md','Inbox'})

    def test_external_hidden_obsidian_files_untouched(self):
        with tempfile.TemporaryDirectory(prefix='notes-hidden-',dir=os.environ.get('TMPDIR')) as folder:
            root=Path(folder);(root/'.obsidian').mkdir()
            config=root/'.obsidian'/'app.json';config.write_bytes(b'{"synthetic":true}')
            v=s.Vault(Path(self.temp.name)/'hidden-data',root)
            self.assertEqual(v.tree(),{'children':[]})
            self.assertEqual(config.read_bytes(),b'{"synthetic":true}')
            self.assertEqual({p.name for p in root.iterdir()},{'.obsidian'})
            v.write('Ordinary.md','kept',create=True)
            tid=v.delete('Ordinary.md')['trash_id'];v.restore(tid)
            self.assertEqual(v.read('Ordinary.md')['content'],'kept')
            self.assertEqual(config.read_bytes(),b'{"synthetic":true}')

    def trash_vault(self,external):
        if not external:return self.v
        folder=Path(self.temp.name)/'external';folder.mkdir()
        return s.Vault(Path(self.temp.name)/'external-data',folder)

    def test_trash_root_symlink_delete_rejected_without_outside_writes(self):
        for external in (False,True):
            with self.subTest(external=external):
                v=self.trash_vault(external)
                outside=Path(self.temp.name)/('outside-delete-'+str(external));outside.mkdir()
                (v.root/'.trash').symlink_to(outside,target_is_directory=True)
                v.write('Keep.md','synthetic',create=True)
                self.bad(lambda:v.delete('Keep.md'))
                self.assertEqual(list(outside.iterdir()),[])
                self.assertEqual(v.read('Keep.md')['content'],'synthetic')

    def test_trash_root_symlink_restore_rejected_without_outside_writes(self):
        for external in (False,True):
            with self.subTest(external=external):
                v=self.trash_vault(external)
                outside=Path(self.temp.name)/('outside-restore-'+str(external));outside.mkdir()
                tid='a'*32;slot=outside/tid;slot.mkdir()
                (slot/'original.json').write_text(json.dumps({'path':'Back.md'}))
                (slot/'Back.md').write_text('synthetic')
                (v.root/'.trash').symlink_to(outside,target_is_directory=True)
                before={p.name:p.read_bytes() for p in slot.iterdir()}
                self.bad(lambda:v.restore(tid))
                self.assertEqual({p.name:p.read_bytes() for p in slot.iterdir()},before)
                self.assertFalse((v.root/'Back.md').exists())

    def test_trash_restore_slot_metadata_payload_symlinks_rejected(self):
        for part in ('slot','original.json','Back.md'):
            with self.subTest(part=part), tempfile.TemporaryDirectory(prefix='notes-trash-links-',dir=os.environ.get('TMPDIR')) as data:
                v=s.Vault(data);trash=v.root/'.trash';trash.mkdir()
                outside=Path(data)/'outside';outside.mkdir()
                tid='b'*32;slot=trash/tid
                if part=='slot':slot.symlink_to(outside,target_is_directory=True)
                else:slot.mkdir()
                for name,content in [('original.json',json.dumps({'path':'Back.md'})),('Back.md','synthetic')]:
                    if part==name:
                        (outside/name).write_text(content);(slot/name).symlink_to(outside/name)
                    else:(slot/name).write_text(content)
                before={p.name:p.read_bytes() for p in outside.iterdir()}
                self.bad(lambda:v.restore(tid))
                self.assertEqual({p.name:p.read_bytes() for p in outside.iterdir()},before)
                self.assertFalse((v.root/'Back.md').exists())

    def test_paths(self):
        for p in ['../x.md','/x.md','a/../b.md','.secret.md','a//b.md','a\\b.md','a/.hidden/b.md','a\x00.md','C:/x.md','a/.','a/..','']:
            with self.subTest(path=p):self.bad(lambda:self.v.write(p,'x',create=True))
        self.bad(lambda:self.v.write('bad.txt','x',create=True))
        (self.v.root/'sym').symlink_to(Path(self.temp.name),target_is_directory=True)
        self.bad(lambda:self.v.write('sym/a.md','x',create=True))
        self.assertNotIn('sym',str(self.v.tree()))
    def test_atomic(self):
        n=self.v.write('A.md','before',create=True)
        real=os.replace
        def observe(a,b):
            self.assertEqual(Path(b).read_text(),'before')
            self.assertEqual(Path(a).read_text(),'after')
            return real(a,b)
        with patch.object(s.os,'replace',side_effect=observe):self.v.write('A.md','after',n['rev'])
        self.assertEqual(self.v.read('A.md')['content'],'after')
        self.assertFalse(list(self.v.root.glob('.write-*')))
    def test_atomic_failure_preserves_original(self):
        n=self.v.write('A.md','before',create=True)
        with patch.object(s.os,'replace',side_effect=OSError('disk')):
            with self.assertRaises(OSError):self.v.write('A.md','after',n['rev'])
        self.assertEqual(self.v.read('A.md')['content'],'before')
        self.assertFalse(list(self.v.root.glob('.write-*')))
    def test_revision_conflict_append(self):
        n=self.v.write('A.md','one',create=True)
        self.bad(lambda:self.v.write('A.md','wrong'),409)
        new=self.v.write('A.md',' two',n['rev'],append=True)
        self.assertEqual(new['content'],'one two')
        self.bad(lambda:self.v.write('A.md','old',n['rev']),409)
        self.bad(lambda:self.v.write('A.md','x',create=True),409)
        (self.v.root/'A.md').write_text('external')
        self.bad(lambda:self.v.write('A.md','wrong',new['rev']),409)
    def test_folders_move_rename_collisions(self):
        self.v.mkdir('Work');self.v.mkdir('Work/One');self.v.mkdir('Work/One/Two')
        self.v.write('Work/One/Two/Idea.md','x',create=True)
        self.v.move('Work/One','Inbox/One')
        self.assertEqual(self.v.read('Inbox/One/Two/Idea.md')['content'],'x')
        self.v.move('Inbox/One/Two/Idea.md','Inbox/Renamed.md')
        self.bad(lambda:self.v.move('Inbox/Renamed.md','Welcome.md'),409)
        self.bad(lambda:self.v.move('Inbox','Inbox/One/Nope'))
        self.bad(lambda:self.v.move('Inbox/Renamed.md','Inbox/x.txt'))
    def test_trash_restore(self):
        self.v.mkdir('Work');self.v.write('Work/A.md','preserve',create=True)
        r=self.v.delete('Work')
        self.assertNotIn('Work',str(self.v.tree()))
        self.assertEqual((self.v.root/'.trash'/r['trash_id']/'Work/A.md').read_text(),'preserve')
        self.v.restore(r['trash_id'])
        self.assertEqual(self.v.read('Work/A.md')['content'],'preserve')
        self.bad(lambda:self.v.restore('../x'))
    def test_search_ranking_external_changes(self):
        self.v.write('Term.md','plain',create=True);self.v.write('A.md','body term only',create=True)
        hits=self.v.search('term')['notes']
        self.assertEqual([h['path'] for h in hits],['Term.md','A.md'])
        self.assertIn('term',hits[1]['snippet'])
        (self.v.root/'A.md').write_text('new external phrase')
        self.assertEqual(self.v.search('external')['notes'][0]['path'],'A.md')
        self.assertTrue(self.v.search()['notes'])
    def test_tree_modified_metadata(self):
        self.v.mkdir('Tree');self.v.write('Tree/Leaf.md','x',create=True)
        tree=self.v.tree()['children'];folder=next(n for n in tree if n['path']=='Tree')
        self.assertIsInstance(folder['modified'],int)
        self.assertEqual(folder['children'][0]['modified'],(self.v.root/'Tree/Leaf.md').stat().st_mtime_ns)
    def test_wikilinks_backlinks(self):
        self.v.mkdir('Work');self.v.write('Work/Target.md','target',create=True)
        self.v.write('Source.md','[[target|alias]] and [[Work/Target]]',create=True)
        self.assertEqual(self.v.resolve('TARGET','Source.md')['path'],'Work/Target.md')
        self.assertEqual(self.v.resolve('Work/Target|alias','Source.md')['path'],'Work/Target.md')
        self.assertIsNone(self.v.resolve('Missing')['path'])
        self.assertEqual(self.v.backlinks('Work/Target.md')['notes'],[{'path':'Source.md','title':'Source'}])
        self.v.write('Target.md','local',create=True)
        self.assertEqual(self.v.resolve('Target','Source.md')['path'],'Target.md')
        self.assertEqual(self.v.resolve('Target','Work/Other.md')['path'],'Work/Target.md')
    def test_backlinks_survive_an_unusable_link_elsewhere(self):
        self.v.write('Target.md','target',create=True)
        self.v.write('Odd.md','[[../Outside]] [[a:b]] [[.hidden]]',create=True)
        self.v.write('Source.md','[[Target]]',create=True)
        self.assertEqual(self.v.backlinks('Target.md')['notes'],[{'path':'Source.md','title':'Source'}])
        self.v.write('Mixed.md','[[../Outside]] [[Target]]',create=True)
        self.assertEqual(self.v.backlinks('Target.md')['notes'],[
            {'path':'Mixed.md','title':'Mixed'}, {'path':'Source.md','title':'Source'}])

    def test_backlinks_target_admission_stays_strict(self):
        for target in ['../Outside.md','.hidden.md','Missing.md']:
            with self.subTest(target=target):
                self.bad(lambda:self.v.backlinks(target),404 if target=='Missing.md' else 400)

    def test_table_alias_and_unusable_links_keep_backlinks(self):
        self.v.write('Target.md','target',create=True)
        # Obsidian escapes the alias pipe inside a table cell; an unusable link elsewhere is skipped.
        self.v.write('Table.md','| a |\n|---|\n| [[Target\\|alias]] |\n',create=True)
        self.v.write('Odd.md','[[bad:name]] [[.hidden]]',create=True)
        self.assertEqual(self.v.resolve('Target\\|alias','Table.md')['path'],'Target.md')
        self.assertEqual(self.v.backlinks('Target.md')['notes'],[{'path':'Table.md','title':'Table'}])
        self.assertEqual(self.v.backlinks('Odd.md')['notes'],[])
    def test_today_idempotent_bangkok(self):
        expected=datetime.now(timezone(timedelta(hours=7))).date().isoformat()
        a=self.v.today();b=self.v.today()
        self.assertEqual(a['path'],'Daily/'+expected+'.md');self.assertEqual(a['rev'],b['rev'])
    def test_restart(self):
        self.v.write('Persist.md','still here',create=True)
        self.assertEqual(s.Vault(self.temp.name).read('Persist.md')['content'],'still here')

class HttpTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp=tempfile.TemporaryDirectory(prefix='notes-http-',dir=os.environ.get('TMPDIR'))
        s.VAULT=s.Vault(cls.temp.name)
        cls.server=s.ThreadingHTTPServer(('127.0.0.1',0),s.Handler)
        cls.port=cls.server.server_port
        s.HOSTS.add('127.0.0.1:'+str(cls.port))
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True);cls.thread.start()
    @classmethod
    def tearDownClass(cls):cls.server.shutdown();cls.server.server_close();cls.thread.join();cls.temp.cleanup()
    def req(self,path,body=None,method=None,headers=None):
        h={'Content-Type':'application/json',**(headers or {})}
        req=Request('http://127.0.0.1:'+str(self.port)+path,data=None if body is None else json.dumps(body).encode(),headers=h,method=method)
        try:
            with urlopen(req) as r:return r.status,json.loads(r.read() or b'{}')
        except HTTPError as e:
            with e:return e.code,json.loads(e.read())
    def test_api_conflicts_safety_and_crud(self):
        self.assertEqual(self.req('/healthz')[0],200)
        self.assertEqual(self.req('/api/tree',headers={'Host':'evil.test'})[0],403)
        self.assertEqual(self.req('/api/note',{'path':'X.md','content':'x'},headers={'Origin':'https://evil.test'})[0],403)
        code,n=self.req('/api/note',{'path':'X.md','content':'alpha'})
        self.assertEqual(code,201)
        self.assertEqual(self.req('/api/note',{'path':'X.md','content':'wrong','rev':'stale'},'PUT')[0],409)
        self.assertEqual(self.req('/api/note',{'path':'X.md','content':'beta','rev':n['rev']},'PUT')[0],200)
        self.assertEqual(self.req('/api/note?path=X.md')[1]['content'],'beta')
        self.assertEqual(self.req('/api/folder',{'path':'Folder'})[0],200)
        self.assertEqual(self.req('/api/move',{'from':'X.md','to':'Folder/X.md'})[0],200)
        self.assertEqual(self.req('/api/search?q=beta')[1]['notes'][0]['path'],'Folder/X.md')
        code,r=self.req('/api/delete',{'path':'Folder/X.md'});self.assertEqual(code,200)
        self.assertEqual(self.req('/api/restore',{'trash_id':r['trash_id']})[0],200)
    def test_private_host_allowlist_denies_loopback_mcp(self):
        rpc={'jsonrpc':'2.0','id':1,'method':'tools/list'}
        with patch.object(s,'HOSTS',{'vault.example.invalid'}),patch.object(s,'ORIGINS',{'https://vault.example.invalid'}):
            self.assertEqual(self.req('/mcp',rpc)[0],403)
            self.assertEqual(self.req('/mcp',rpc,headers={'Host':'localhost:'+str(self.port)})[0],403)
            self.assertEqual(self.req('/mcp',rpc,headers={'Host':'vault.example.invalid'})[0],200)
            self.assertEqual(self.req('/api/note',{'path':'Denied.md','content':'x'},headers={'Host':'vault.example.invalid','Origin':'https://foreign.example.invalid'})[0],403)

    def test_dropped_reply_draft_switch_and_its_stored_value_are_gone(self):
        # notes#26: the dropped reply-draft switch (#20) is not listed, cannot be flipped, and a saved value is pruned.
        self.assertNotIn('reply-draft',[x['id'] for x in self.req('/api/switches')[1]['switches']])
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'reply-draft':True,'tables-and-links':True}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':True})
            self.assertNotIn('reply-draft',[x['id'] for x in v.switches()['switches']])
            with self.assertRaises(s.Problem) as c:v.set_switch('reply-draft',True)
            self.assertEqual(c.exception.status,404)
        self.assertFalse((Path(__file__).parents[1]/'web'/'reply.js').exists())

    def test_read_links_switch_removed_and_its_stored_value_pruned(self):
        # notes#34: tappable links and tables are on for everyone; the read-links switch is gone, can't be flipped, and a saved value is pruned.
        self.assertNotIn('read-links',[x['id'] for x in self.req('/api/switches')[1]['switches']])
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'read-links':False,'tables-and-links':True}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':True})
            self.assertNotIn('read-links',[x['id'] for x in v.switches()['switches']])
            with self.assertRaises(s.Problem) as c:v.set_switch('read-links',True)
            self.assertEqual(c.exception.status,404)

    def test_notes_local_parity_switch_removed_and_its_stored_value_pruned(self):
        # notes#70: Rearrange, move lines and the notes-local layout are on for everyone; the switch is gone, can't be flipped, and a saved value is pruned.
        self.assertNotIn('notes-local-parity',[x['id'] for x in self.req('/api/switches')[1]['switches']])
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'notes-local-parity':True,'tables-and-links':False}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':False})
            self.assertNotIn('notes-local-parity',[x['id'] for x in v.switches()['switches']])
            with self.assertRaises(s.Problem) as c:v.set_switch('notes-local-parity',True)
            self.assertEqual(c.exception.status,404)

    def test_read_images_switch_removed_and_its_stored_value_pruned(self):
        # notes#33: photos in notes are on for everyone; the read-images switch is gone, can't be flipped, and a saved value is pruned.
        self.assertNotIn('read-images',[x['id'] for x in self.req('/api/switches')[1]['switches']])
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'read-images':True,'tables-and-links':False}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':False})
            self.assertNotIn('read-images',[x['id'] for x in v.switches()['switches']])
            with self.assertRaises(s.Problem) as c:v.set_switch('read-images',True)
            self.assertEqual(c.exception.status,404)

    def test_note_edge_switch_removed_and_its_stored_value_pruned(self):
        # notes#126: the open note beside the list is on for everyone; the switch is gone, can't be flipped, and a saved value is pruned.
        self.assertNotIn('note-edge',[x['id'] for x in self.req('/api/switches')[1]['switches']])
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'note-edge':False,'tables-and-links':True}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':True})
            with self.assertRaises(s.Problem) as c:v.set_switch('note-edge',True)
            self.assertEqual(c.exception.status,404)

    def test_switches_off_by_default_owner_flip_persists(self):
        # wizard.app-switches/1 (issue 19): off by default, box state, the Origin plus X-Wizard-Switch: 1 to flip.
        code,doc=self.req('/api/switches')
        self.assertEqual(code,200);self.assertEqual(doc['contract'],'wizard.app-switches/1')
        row=next(x for x in doc['switches'] if x['id']=='friendly-phone')
        self.assertEqual((row['on'],row['default'],row['issues']),(False,False,['humanitylabs-org/wizard-notes#19']))
        origin={'Origin':'http://127.0.0.1:'+str(self.port)}
        flip={'id':'friendly-phone','on':True}
        self.assertEqual(self.req('/api/switches',flip,headers=origin)[0],403)
        self.assertEqual(self.req('/api/switches',flip,headers={'X-Wizard-Switch':'1'})[0],403)
        self.assertEqual(self.req('/api/switches',flip,headers={'X-Wizard-Switch':'1','Origin':'https://evil.test'})[0],403)
        sw={**origin,'X-Wizard-Switch':'1'}
        self.assertEqual(self.req('/api/switches',{'id':'nope','on':True},headers=sw)[0],404)
        self.assertEqual(self.req('/api/switches',{'id':'friendly-phone','on':'yes'},headers=sw)[0],400)
        on=lambda doc:next(x for x in doc['switches'] if x['id']=='friendly-phone')['on']
        try:
            code,doc=self.req('/api/switches',flip,headers=sw)
            self.assertEqual(code,200);self.assertTrue(on(doc))
            self.assertTrue(on(s.Vault(self.temp.name).switches()))
            self.assertFalse((s.VAULT.root/'switches.json').exists(),'switch state stays outside the vault')
        finally:self.req('/api/switches',{'id':'friendly-phone','on':False},headers=sw)
        self.assertFalse(on(self.req('/api/switches')[1]))

    def test_mcp_direct_credential_and_gateway_route(self):
        rpc={'jsonrpc':'2.0','id':1,'method':'tools/list'}
        with patch.object(s,'MCP_TOKEN','fixture-not-a-credential'):
            self.assertEqual(self.req('/mcp',rpc)[0],401)
            self.assertEqual(self.req('/mcp',rpc,headers={'Authorization':'Bearer fixture-not-a-credential'})[0],200)
            self.assertEqual(self.req('/gateway/mcp',rpc,headers={'Host':s.INTERNAL_HOST})[0],200)
            self.assertEqual(self.req('/gateway/mcp',rpc,headers={'Host':s.INTERNAL_HOST,'Origin':'https://foreign.example.invalid'})[0],403)
            self.assertEqual(self.req('/gateway/mcp',rpc,headers={'Origin':'http://127.0.0.1:'+str(self.port)})[0],401)

    def test_switches_off_by_default_owner_flip_persists(self):
        # wizard.app-switches/1 (issue 17): off by default, box state, the Origin plus X-Wizard-Switch: 1 to flip.
        code,doc=self.req('/api/switches')
        self.assertEqual(code,200);self.assertEqual(doc['contract'],'wizard.app-switches/1')
        row=next(x for x in doc['switches'] if x['id']=='tables-and-links')
        self.assertEqual((row['on'],row['default'],row['issues']),(False,False,['humanitylabs-org/wizard-notes#17']))
        origin={'Origin':'http://127.0.0.1:'+str(self.port)}
        flip={'id':'tables-and-links','on':True}
        self.assertEqual(self.req('/api/switches',flip,headers=origin)[0],403)
        self.assertEqual(self.req('/api/switches',flip,headers={'X-Wizard-Switch':'1'})[0],403)
        self.assertEqual(self.req('/api/switches',flip,headers={'X-Wizard-Switch':'1','Origin':'https://evil.test'})[0],403)
        sw={**origin,'X-Wizard-Switch':'1'}
        self.assertEqual(self.req('/api/switches',{'id':'nope','on':True},headers=sw)[0],404)
        self.assertEqual(self.req('/api/switches',{'id':'tables-and-links','on':'yes'},headers=sw)[0],400)
        try:
            code,doc=self.req('/api/switches',flip,headers=sw)
            self.assertEqual(code,200);self.assertTrue(doc['switches'][0]['on'])
            self.assertTrue(s.Vault(self.temp.name).switches()['switches'][0]['on'])
            self.assertFalse((s.VAULT.root/'switches.json').exists(),'switch state stays outside the vault')
        finally:self.req('/api/switches',{'id':'tables-and-links','on':False},headers=sw)
        self.assertFalse(self.req('/api/switches')[1]['switches'][0]['on'])

    def test_notes_local_extras_and_auto_merge_switches_removed_and_pruned(self):
        # notes#73: agent notebooks, the merge sheet, the open-note cache and Insert date are on for everyone; the
        # notes-local-extras switch and the auto-merge switch it made redundant are gone, can't be flipped, and saved values are pruned.
        ids=[x['id'] for x in self.req('/api/switches')[1]['switches']]
        self.assertNotIn('notes-local-extras',ids);self.assertNotIn('auto-merge',ids)
        with tempfile.TemporaryDirectory() as d:
            (Path(d)/'switches.json').write_text(json.dumps({'notes-local-extras':True,'auto-merge':True,'tables-and-links':False}),encoding='utf-8')
            v=s.Vault(d)
            self.assertEqual(json.loads((Path(d)/'switches.json').read_text(encoding='utf-8')),{'tables-and-links':False})
            for gone in ('notes-local-extras','auto-merge'):
                self.assertNotIn(gone,[x['id'] for x in v.switches()['switches']])
                with self.assertRaises(s.Problem) as c:v.set_switch(gone,True)
                self.assertEqual(c.exception.status,404)

    def test_mcp(self):
        def rpc(method,params={}):return self.req('/mcp',{'jsonrpc':'2.0','id':1,'method':method,'params':params})[1]['result']
        self.assertEqual(rpc('initialize')['serverInfo']['name'],'notes')
        self.assertEqual(len(rpc('tools/list')['tools']),7)
        result=rpc('tools/call',{'name':'notes_write','arguments':{'path':'MCP.md','content':'tool proof','create':True}})
        self.assertFalse(result['isError'])
        self.assertEqual(rpc('tools/call',{'name':'notes_read','arguments':{'path':'MCP.md'}})['structuredContent']['content'],'tool proof')
        self.assertTrue(rpc('tools/call',{'name':'notes_write','arguments':{'path':'MCP.md','content':'wrong','rev':'stale'}})['isError'])

    def test_every_note_an_agent_gets_links_to_it(self):  # wizard-os#2017; page side: tests/item-links.test.mjs
        from urllib.parse import parse_qs,unquote,urlsplit
        def call(name,**args):return self.req('/mcp',{'jsonrpc':'2.0','id':1,'method':'tools/call','params':{'name':name,'arguments':args}})[1]['result']['structuredContent']
        def opens(note):
            url=urlsplit(note['link']);q=parse_qs(url.query);place=q['page'][0]
            self.assertEqual((url.path,q['open']),('/wizard-os-home/',['wizard-notes']));self.assertNotIn(' ',place);self.assertTrue(place.startswith('#note='))
            self.assertNotIn('&',place);self.assertNotIn('#',place[1:])
            return unquote(place[len('#note='):])
        path='Ünï & 50% #1 แผน.md'
        made=call('notes_write',path=path,content='link proof',create=True);self.assertEqual(opens(made),path)
        self.assertEqual(call('notes_read',path=path)['link'],made['link'])
        self.assertIn(made['link'],[n['link'] for n in call('notes_search',q='link proof')['notes']])
        self.assertEqual(opens(call('notes_move',**{'from':path,'to':'Moved.md'})),'Moved.md')
        call('notes_mkdir',path='Made folder');self.assertNotIn('link',call('notes_move',**{'from':'Made folder','to':'Other folder'}))

if __name__=='__main__':unittest.main()
