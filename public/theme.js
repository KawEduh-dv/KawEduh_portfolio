document.documentElement.classList.add('js');
try { const saved=localStorage.getItem('kaweduh-theme'); if(saved==='light'||saved==='dark')document.documentElement.dataset.theme=saved; } catch {}