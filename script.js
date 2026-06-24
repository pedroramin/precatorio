const LINKS = {
  pendentes: 'https://www.tjsp.jus.br/cac/scp/webRelPublicLstPagPrecatPendentes.aspx',
  valores: 'https://www.tjsp.jus.br/cac/scp/aPublicacao_ConsultaDividaAnual.aspx'
};

const loginView = document.querySelector('#loginView');
const appView = document.querySelector('#appView');
const toast = document.querySelector('#toast');

function showToast(text){ toast.textContent = text; toast.classList.remove('hidden'); setTimeout(()=>toast.classList.add('hidden'), 1800); }
function showApp(){ loginView.classList.add('hidden'); appView.classList.remove('hidden'); }
function showLogin(){ appView.classList.add('hidden'); loginView.classList.remove('hidden'); }

if(localStorage.getItem('precatorios_logged') === '1') showApp();

document.querySelector('#loginForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const email = document.querySelector('#email').value.trim();
  const pass = document.querySelector('#password').value.trim();
  if(email === 'admin@precatorios.local' && pass === 'admin123'){
    localStorage.setItem('precatorios_logged','1');
    showApp();
  } else showToast('Login inválido. Use o acesso de demonstração.');
});

document.querySelector('#logoutBtn').addEventListener('click', ()=>{ localStorage.removeItem('precatorios_logged'); showLogin(); });

document.querySelectorAll('.nav[data-target], [data-go]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const target = btn.dataset.target || btn.dataset.go;
    document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active-screen'));
    document.querySelector('#'+target).classList.add('active-screen');
    document.querySelectorAll('.nav').forEach(n=>n.classList.remove('active'));
    const nav = document.querySelector(`.nav[data-target="${target}"]`);
    if(nav) nav.classList.add('active');
  });
});

document.querySelectorAll('[data-open]').forEach(btn=>{
  btn.addEventListener('click', ()=> window.open(LINKS[btn.dataset.open], '_blank', 'noopener,noreferrer'));
});

document.querySelectorAll('[data-copy]').forEach(btn=>{
  btn.addEventListener('click', async ()=>{
    await navigator.clipboard.writeText(btn.dataset.copy);
    showToast('Copiado: ' + btn.dataset.copy);
  });
});

function updateSummary(){
  const p = localStorage.getItem('pendente_file') || 'Não informado';
  const v = localStorage.getItem('valor_file') || 'Não informado';
  document.querySelector('#pendenteName').textContent = p;
  document.querySelector('#valorName').textContent = v;
  document.querySelector('#sessionSummary').innerHTML = `<b>Lista pendente:</b> ${p}<br><b>PDF de valores:</b> ${v}`;
}

document.querySelector('#pendenteFile').addEventListener('change', e=>{
  const name = e.target.files?.[0]?.name || 'Nenhum arquivo selecionado.';
  localStorage.setItem('pendente_file', name);
  updateSummary();
});
document.querySelector('#valorFile').addEventListener('change', e=>{
  const name = e.target.files?.[0]?.name || 'Nenhum arquivo selecionado.';
  localStorage.setItem('valor_file', name);
  updateSummary();
});
document.querySelector('#clearFiles').addEventListener('click', ()=>{
  localStorage.removeItem('pendente_file');
  localStorage.removeItem('valor_file');
  updateSummary();
});
updateSummary();
