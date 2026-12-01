"""Bundle this dependency-free local app into a file-openable preview.
Scoped module wrappers preserve the authored ES-module boundaries.
"""
from pathlib import Path
import base64,json,mimetypes,re
site=Path(__file__).resolve().parents[1]
chunks=[]
for name in ['model','targets','accounts','pilot','economics','production','sales']:
    code=(site/f'{name}.js').read_text()
    if name=='targets':
        for asset in sorted((site/'assets'/'logos').glob('*')):
            if asset.is_file():
                mime=mimetypes.guess_type(asset.name)[0] or 'application/octet-stream'
                encoded=base64.b64encode(asset.read_bytes()).decode()
                code=code.replace('assets/logos/'+asset.name,f'data:{mime};base64,{encoded}')
    names=re.findall(r'^export\s+(?:function|const|let|class)\s+(\w+)',code,re.M)
    assert names, name
    code=re.sub(r'^export\s+','',code,flags=re.M)
    code=re.sub(r"^import\s*\{([^}]+)\}\s*from\s*['\"]\./(\w+)\.js['\"];?",lambda m:'const {'+m[1]+'}=__'+m[2]+';',code,flags=re.M)
    assert not re.search(r'^import\s',code,re.M)
    chunks.append(f'const __{name}=(()=>{{\n{code}\nreturn {{{",".join(names)}}};\n}})();')
app=(site/'app.js').read_text()
app=re.sub(r"^import\s*\{([^}]+)\}\s*from\s*['\"]\./(\w+)\.js['\"];?",lambda m:'const {'+m[1]+'}=__'+m[2]+';',app,flags=re.M)
old="await Promise.all(['Account_Register','Evidence_Register','Model_Specification'].map(async n=>{const res=await fetch(`./data/${n}.json`);if(!res.ok)throw Error(n);return res.json()}))"
assert old in app
embedded=[json.loads((site/'data'/f'{n}.json').read_text()) for n in ['Account_Register','Evidence_Register','Model_Specification']]
app=app.replace(old,json.dumps(embedded,ensure_ascii=False,separators=(',',':')))
chunks.append('(async()=>{\n'+app+'\n})();')
js='\n'.join(chunks).replace('</script','<\\/script')
css='\n'.join((site/n).read_text() for n in ['styles.css','research.css','pilot.css','economics.css','sales.css','production.css','plan.css'])
html=(site/'index.html').read_text()
html=re.sub(r'<link rel="stylesheet"[^>]+>','',html)
html=html.replace('</head>','<style>'+css+'</style></head>')
html=html.replace('<script type="module" src="app.js"></script>','<script type="module">'+js+'</script>')
(site/'preview.html').write_text(html)
print('Built preview.html:',len(html.encode()),'bytes. No network needed for application code or data.')
