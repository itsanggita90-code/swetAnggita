const toggle=document.getElementById('menuToggle');const menu=document.getElementById('menu');
toggle.addEventListener('click',()=>{const opened=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.getElementById('loginForm').addEventListener('submit',event=>{event.preventDefault();document.getElementById('loginMessage').textContent='Ini masih contoh tampilan. Hubungkan Supabase Auth/backend sebelum digunakan untuk akun member sungguhan.';});
