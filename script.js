const toggle=document.getElementById('menuToggle');const menu=document.getElementById('menu');
toggle.addEventListener('click',()=>{const opened=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(opened));});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));

const demoAccount={username:'demo',password:'demo123'};
const loginForm=document.getElementById('loginForm');
const loginMessage=document.getElementById('loginMessage');

loginForm.addEventListener('submit',event=>{
  event.preventDefault();
  const formData=new FormData(loginForm);
  const username=String(formData.get('username')).trim();
  const password=String(formData.get('password'));

  if(username===demoAccount.username && password===demoAccount.password){
    loginMessage.textContent='Login demo berhasil. Akun member demo sudah aktif.';
    loginMessage.className='login-success';
    loginForm.reset();
  }else{
    loginMessage.textContent='Username atau password salah. Gunakan akun demo yang tersedia.';
    loginMessage.className='login-error';
  }
});
