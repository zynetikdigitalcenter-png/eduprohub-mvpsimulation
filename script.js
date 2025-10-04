// navigation & history
const screens = Array.from(document.querySelectorAll('.screen'));
let historyStack = ['home'];
document.querySelectorAll('[data-target]').forEach(btn=>btn.addEventListener('click', e=>navigateTo(e.target.dataset.target)));
document.querySelectorAll('.mini-card').forEach(c=>c.addEventListener('click', e=>navigateTo(e.currentTarget.dataset.target)));
document.querySelectorAll('.back').forEach(b=>b.addEventListener('click', ()=>historyBack()));
function navigateTo(id){
  screens.forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  historyStack.push(id);
}
// history back
function historyBack(){
  if(historyStack.length>1) historyStack.pop();
  const prev = historyStack[historyStack.length-1];
  screens.forEach(s=>s.classList.remove('active'));
  document.getElementById(prev).classList.add('active');
}
// toast
function showToast(msg, timeout=2200){
  const t=document.getElementById('toast'); t.innerText=msg; t.style.display='block';
  setTimeout(()=>t.style.display='none', timeout);
}
// simulated credits buy
document.getElementById('buyCreditsBtn').addEventListener('click', ()=>{
  const el = document.getElementById('credits'); let val = parseInt(el.innerText||'0'); val += 100; el.innerText = val; showToast('100 crédits ajoutés (simulation)');
});
// Revision IA simulation
document.getElementById('askBtn').addEventListener('click', ()=>{
  const q = document.getElementById('q').value.trim();
  const area = document.getElementById('iaArea');
  if(!q){ area.innerHTML='<p class="muted">Entrez une question.</p>'; return; }
  area.innerHTML = '<p class="muted">Génération en cours…</p>';
  setTimeout(()=>{
    const fake = `<h4>Question :</h4><p>${escapeHtml(q)}</p><h4>Réponse :</h4><p>Voici une explication simple et pas-à-pas pour: <strong>${escapeHtml(q)}</strong>. (Réponse simulée)</p><ol><li>Point 1 : concept clé</li><li>Point 2 : méthode</li><li>Exemple : application pratique</li></ol><p class="muted">Adapté au programme local — simulation.</p>`;
    area.innerHTML = fake;
    // deduct credits
    const creditsEl = document.getElementById('credits'); let v = parseInt(creditsEl.innerText||'0'); v = Math.max(0, v-50); creditsEl.innerText = v;
    showToast('-50 crédits');
  }, 900 + Math.random()*800);
});
// vocal simulate
document.getElementById('simulateAudio').addEventListener('click', ()=>{
  showToast('Enregistrement (simulation) — lecture disponible');
  setTimeout(()=>{ document.getElementById('q').value = 'Explique le théorème de Pythagore (simulé)'; }, 800);
});
// Marketplace buy simulation
document.querySelectorAll('.buy').forEach(b=>b.addEventListener('click', e=>{
  const card = e.target.closest('.product'); const id=card.dataset.id; showToast('Achat simulé effectué ✅'); document.getElementById('marketMsg').innerText = 'Commande simulée : ' + card.querySelector('h3').innerText;
}));
// CV generator simulation
document.getElementById('cvForm').addEventListener('submit', e=>{
  e.preventDefault();
  const name = document.getElementById('cv_name').value||'Nom';
  const field = document.getElementById('cv_field').value||'Filière';
  const skills = document.getElementById('cv_skills').value||'';
  const preview = document.getElementById('cvPreview');
  preview.innerHTML = `<div><h3>${escapeHtml(name)}</h3><p><strong>${escapeHtml(field)}</strong></p><p>${escapeHtml(skills)}</p><hr><p class="muted">CV simulé — téléchargez / exportez via la version finale.</p></div>`;
  showToast('CV généré (simulation)');
});
// simple helper
function escapeHtml(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }