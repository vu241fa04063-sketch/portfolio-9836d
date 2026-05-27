async function fetchProjects(){
  const el = document.getElementById('projects-list');
  el.textContent = 'Loading...';
  try{
    const res = await fetch('/api/projects');
    const data = await res.json();
    el.innerHTML = '';
    if(data.length === 0) el.textContent = 'No projects yet.';
    data.forEach(p => {
      const d = document.createElement('div'); d.className='project';
      d.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p><p><b>Tech:</b> ${p.tech ? p.tech.join(', ') : ''}</p>`;
      el.appendChild(d);
    });
  }catch(e){ el.textContent = 'Failed to load projects'; }
}

function escapeHtml(s){ if(!s) return ''; return s.replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[c])); }

document.getElementById('project-form').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = e.target;
  const body = {
    title: form.title.value.trim(),
    description: form.description.value.trim(),
    link: form.link.value.trim(),
    tech: form.tech.value.split(',').map(s=>s.trim()).filter(Boolean)
  };
  try{
    const res = await fetch('/api/projects',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(res.ok){
      form.reset();
      fetchProjects();
    } else { alert('Failed to add project'); }
  }catch(err){ alert('Network error'); }
});

fetchProjects();
