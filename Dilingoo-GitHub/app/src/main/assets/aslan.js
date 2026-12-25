// Ana sayfada kullanıcının adıyla selamlama
const home9=home;home=()=>{home9();const h=app.querySelector('#anasayfa h1');if(h&&me.name!=='Öğrenci')h.textContent=h.textContent.replace('! 👋',', '+me.name+'! 👋')};
home();
