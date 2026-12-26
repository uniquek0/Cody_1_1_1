'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const readTheme = () => { try { return localStorage.getItem('portfolio-theme'); } catch { return null; } };
const state = { theme: readTheme() || (systemTheme.matches ? 'dark' : 'light'), projects: { status: 'idle', repos: [], filter: 'All' }, form: { errors: {}, touched: new Set(), success: false } };
const renderTheme = () => { document.documentElement.dataset.theme = state.theme; $('#theme').textContent = state.theme === 'dark' ? '☀' : '☾'; $('#theme').setAttribute('aria-pressed', String(state.theme === 'dark')); };
renderTheme();
$('#theme').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('portfolio-theme', state.theme); } catch {} renderTheme(); });
systemTheme.addEventListener('change', e => { if (!readTheme()) { state.theme = e.matches ? 'dark' : 'light'; renderTheme(); } });
const closeMenu = () => { $('#nav').classList.remove('active'); $('#menu').setAttribute('aria-expanded','false'); };
$('#menu').addEventListener('click', () => { const open = $('#nav').classList.toggle('active'); $('#menu').setAttribute('aria-expanded', String(open)); });
$$('#nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
const renderScroll = () => { $('#header').classList.toggle('scrolled', scrollY >= 60); $('#top').hidden = scrollY < 300; };
window.addEventListener('scroll', renderScroll, { passive:true }); renderScroll();
$('#top').addEventListener('click', () => window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'}));
if ('IntersectionObserver' in window && !reducedMotion.matches) { document.body.classList.add('motion'); const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);} }), {threshold:0.2}); $$('.reveal').forEach(el => observer.observe(el)); }
const phrase = 'Mathematics & Engineering';
if (!reducedMotion.matches) { let i=0; const type = () => { $('#typing').textContent=phrase.slice(0,++i); if(i<phrase.length) setTimeout(type,75); }; type(); }
// Escape external API data before inserting HTML.
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const renderProjects = () => {
  const {status,repos,filter} = state.projects;
  const grid=$('#project-grid'), notice=$('#project-status'), filters=$('#filters');
  grid.innerHTML=''; notice.textContent=''; filters.innerHTML='';
  if(status==='loading'){notice.textContent='로딩 중...';return;}
  if(status==='error'){notice.textContent='프로젝트를 불러올 수 없습니다. ';const retry=document.createElement('button');retry.textContent='다시 시도';retry.addEventListener('click',loadProjects);notice.append(retry);return;}
  if(status!=='success')return;
  if(!repos.length){notice.textContent='표시할 프로젝트가 없습니다.';return;}
  const languages=['All',...new Set(repos.map(repo=>repo.language || 'Other'))];
  languages.forEach(language=>{const button=document.createElement('button');button.textContent=language;button.classList.toggle('active',language===filter);button.setAttribute('aria-pressed',String(language===filter));button.addEventListener('click',()=>{state.projects.filter=language;renderProjects();[...filters.children].find(b=>b.textContent===language)?.focus();});filters.append(button);});
  const visible=repos.filter(repo=>filter==='All'||(repo.language||'Other')===filter);
  if(!visible.length){notice.textContent='표시할 프로젝트가 없습니다.';return;}
  notice.textContent=`${visible.length} repositories`;
  grid.innerHTML=visible.map(({name,description,language,stargazers_count,forks_count})=>`<article class="project-card"><h3><a href="https://github.com/uniquek0/${encodeURIComponent(name)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a></h3><p>${escapeHTML(description || 'No description provided.')}</p><p>${escapeHTML(language || 'Other')} · ★ ${escapeHTML(stargazers_count)} · Forks ${escapeHTML(forks_count)}</p></article>`).join('');
};
async function loadProjects(){state.projects={status:'loading',repos:[],filter:'All'};renderProjects();try{const response=await fetch('https://api.github.com/users/uniquek0/repos?per_page=100&sort=updated');if(!response.ok)throw new Error(`HTTP ${response.status}`);const repos=await response.json();if(!Array.isArray(repos))throw new Error('Invalid response');state.projects={status:'success',repos,filter:'All'};}catch(error){console.error('GitHub API:',error);state.projects={status:'error',repos:[],filter:'All'};}renderProjects();}
loadProjects();
const fields=['name','email','message'];
const validate = field => {const value=$(`#${field}`).value.trim();if(!value)return 'This field is required.';if(field==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))return 'Enter a valid email address.';return '';};
const renderForm = () => {fields.forEach(field=>{const error=state.form.touched.has(field)?state.form.errors[field]||'':'';const input=$(`#${field}`);$(`#${field}-error`).textContent=error;input.classList.toggle('invalid',Boolean(error));input.setAttribute('aria-invalid',String(Boolean(error)));});$('#form-status').textContent=state.form.success?'Validation successful! No email was sent.':'';};
fields.forEach(field=>$(`#${field}`).addEventListener('input',()=>{state.form.touched.add(field);state.form.errors[field]=validate(field);state.form.success=false;renderForm();}));
$('#contact-form').addEventListener('submit',event=>{event.preventDefault();fields.forEach(field=>{state.form.touched.add(field);state.form.errors[field]=validate(field);});state.form.success=fields.every(field=>!state.form.errors[field]);renderForm();if(!state.form.success)$(`#${fields.find(field=>state.form.errors[field])}`).focus();});
