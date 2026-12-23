"""Export a standalone, non-submitting demo from the built Next.js HTML."""
import base64, re, pathlib, sys
root=pathlib.Path(__file__).resolve().parents[1]
app=root/'.next/server/app'
html=(app/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<script\b[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<link\b[^>]*>','',html)
html=html.replace('href="/#','href="#')
css='\n'.join(p.read_text(encoding='utf-8') for p in (root/'.next/static').rglob('*.css'))
def uri(rel,mime):
    return f'data:{mime};base64,'+base64.b64encode((root/'public'/rel).read_bytes()).decode()
for p in (root/'public/fonts').glob('*.ttf'):
    css=css.replace('/fonts/'+p.name,uri('fonts/'+p.name,'font/ttf'))
for p in (root/'public/images').glob('*.webp'):
    html=html.replace('/images/'+p.name,uri('images/'+p.name,'image/webp'))
html=html.replace('</head>',f'<style>{css}\ndialog{{border:1px solid #dce6f1;border-radius:14px;max-width:min(720px,92vw);max-height:85vh;margin:auto;padding:24px;box-shadow:0 10px 70px #0004}}dialog::backdrop{{background:#0b2545ab}}dialog .utility{{margin:0;padding:0}}dialog .utility a{{display:none}}</style><link rel="icon" href="{uri("icon.svg","image/svg+xml")}"></head>')
for slug in ('privacy-policy','terms'):
    markup=(app/(slug+'.html')).read_text(encoding='utf-8')
    match=re.search(r'<main[^>]*>.*?</main>',markup,re.S)
    assert match
    html=html.replace(f'href="/{slug}"',f'href="#{slug}" data-dialog="{slug}"')
    html=html.replace('</body>',f'<dialog id="{slug}"><form method="dialog"><button class="btn outline" type="submit">Close</button></form>{match.group(0)}</dialog></body>')
script="""
<script>
document.addEventListener('click', e => {const link=e.target.closest('[data-dialog]');if(link){e.preventDefault();document.getElementById(link.dataset.dialog).showModal();}const nav=e.target.closest('.mobile-menu a');if(nav)nav.closest('details').open=false;});
const form=document.querySelector('.enquiry');
const fields=form.querySelector('.enquiry-fields');
const submit=form.querySelector('button[type=submit]');
const status=form.querySelector('.form-status');
form.querySelector('[data-enquiry-unavailable]')?.remove();
form.querySelector('noscript')?.remove();
form.querySelector('.form-note').textContent='Use sample details to test the form.';
submit.querySelector('span').textContent='Test service request';
fields.hidden=false;
fields.disabled=false;
submit.disabled=false;
form.addEventListener('submit', e => { e.preventDefault();const values=new FormData(form);const node=status;node.hidden=false;
const phone=String(values.get('phone')).trim();const digits=phone.replace(/\\D/g,'');if(!/^[+\\d(). -]{10,22}$/.test(phone)||digits.length<10||digits.length>15){node.textContent='Please enter a valid phone number.';return}
if(String(values.get('issue')).trim().length<10||String(values.get('name')).trim().length<2||String(values.get('company')).trim().length<2){node.textContent='Please enter valid contact and issue details.';return}
if(values.get('website')){node.textContent='Request rejected.';return}node.textContent='Preview successful: your sample request passed validation. No information was sent or stored.';node.scrollIntoView({block:'nearest',behavior:'smooth'});
});
</script>
"""
html=html.replace('</body>',script+'</body>')
out=pathlib.Path(sys.argv[1])
out.write_text(html, encoding='utf-8')
assert 'data:image/webp;base64,' in html and 'data:font/ttf;base64,' in html
assert '/_next/static/' not in html
print(f'Wrote {out} ({out.stat().st_size} bytes)')
