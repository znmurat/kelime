// Yazı tipleri ve görsel kimlik
document.head.insertAdjacentHTML('beforeend',`<style>
body,input,textarea,select{font-family:Nunito,system-ui,sans-serif}
h1,h2,.hero b,.card>b,.row>b,.qno,.step,.pill,.qtop span{font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:700;letter-spacing:.01em}
button{font-family:Fredoka,Nunito,system-ui,sans-serif!important;font-weight:500}
.w,#kart .tr,[lang=en].tr{font-family:Fredoka,Nunito,system-ui,sans-serif;font-weight:600}
h1,h2,.w,.hero b,button{overflow-wrap:anywhere}h1{font-size:clamp(1.35rem,6.5vw,1.9rem)}.w{font-size:clamp(1.7rem,9vw,2.5rem)!important}
.card .tr{font-size:clamp(1.15rem,5.5vw,1.35rem);line-height:1.45}
.top h1{color:#ffd84d;text-shadow:0 3px 0 #5b3a99}
.hero b{color:#fff7c2;text-shadow:0 2px 0 #3f7a55}
.pill{display:inline-block;background:#fff;color:#2b1650;border:2px solid #c9a6f7;box-shadow:0 3px 0 #8d68c4}
.pill:nth-of-type(2){border-color:#ffd84d;box-shadow:0 3px 0 #c99a12}.pill:nth-of-type(3){border-color:#8be478;box-shadow:0 3px 0 #4b9c3c}
button.main,#basla,.green{box-shadow:0 4px 0 #0004}button.main:active,#basla:active{transform:translateY(3px);box-shadow:none}
body:not(.quiz):not(.prof) .card>.row>b,body:not(.quiz):not(.prof) .card>b{color:#ffd84d}
body:not(.quiz):not(.prof) .lila>.row>b{color:#5b3a99}
body.prof h2,body.prof #ad{color:#5b3a99}
.me img{border-radius:28px!important;height:auto;flex:none}
:root body,:root body *{font-family:"Segoe UI",Roboto,Arial,sans-serif!important}
</style>`);
const sabit=(sec,run)=>{let img;return(...a)=>{run(...a);const n=app.querySelector(sec);if(!n)return;if(img)n.replaceWith(img);else img=n}};
home=sabit('.hero img',home);const uyar=t=>app.insertAdjacentHTML('afterbegin',`<p class="card" role="alert">${String(t).replace(/[<>&]/g,'')}</p>`);
const profile0=profile;profile=()=>{try{profile0()}catch(e){uyar('Profil açılamadı: '+e.message);return}
 const img=app.querySelector('.me img'),fail=()=>{img.replaceWith('🐘');uyar('Profil görseli yüklenemedi (sürüm 10).')};img.onerror=()=>{const src=img.src;img.onerror=fail;try{const bin=atob(src.split(',')[1]);img.src=URL.createObjectURL(new Blob([Uint8Array.from(bin,c=>c.charCodeAt(0))],{type:'image/jpeg'}))}catch(e){fail()}};
 if(img.complete&&!img.naturalWidth)fail();app.insertAdjacentHTML('beforeend','<p class="soft">Sürüm 10</p>')};
home();
