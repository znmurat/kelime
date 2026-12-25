// Konuşma modları: fil ekranı ve cevapların Türkçesi
document.head.insertAdjacentHTML('beforeend',`<style>
body.quiz textarea{background:#fff;color:#14204a}body.quiz .msg.ik{background:#fff;color:#14204a}body.quiz .yaz{background:#b9ece0;border-radius:18px;padding:8px}
body.quiz .yaz button{background:#fff}.yaz button{display:inline-block;width:auto;margin:6px 6px 0 0;padding:8px 16px}body.konusma .fil{max-width:260px;margin-bottom:4px}
</style>`);
function turkce(yer,metin){const s=document.createElement('small');s.style.cssText='display:block;margin-top:6px;opacity:.85';s.textContent='🇹🇷 …';yer.append(s);
 google(metin,'en','tr').catch(()=>memory(metin,'en','tr')).then(r=>s.textContent='🇹🇷 '+r.metin,()=>s.textContent='🇹🇷 Türkçesi için internet bağlantısı gerekiyor.')}
function filEkrani(n,max,geri){app.querySelector('h1')?.previousElementSibling?.remove();
 app.insertAdjacentHTML('afterbegin',head(n,max));document.body.classList.remove('mod');document.body.classList.add('quiz','konusma');kapat.onclick=()=>geri();window.scrollTo(0,0)}
const show30=show;show=h=>{document.body.classList.remove('konusma');show30(h)};
const tur30=tur;tur=(k,i,sec,n,sonuc)=>{tur30(k,i,sec,n,sonuc);filEkrani(Math.min(n+1,sec.length),sec.length,()=>liste(k));
 if(n>=sec.length)document.getElementById('balon').textContent='🎉 Harika bir çalışma çıkardın!'};
const gorusme30=gorusme;gorusme=s=>{gorusme30(s);filEkrani(0,8,()=>{nav.style.display='';giris()});nav.style.display='none';
 const liste_=app.querySelector('.sohbet'),cubuk=app.querySelector('progress');let n=0;
 new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(d=>{if(d.classList?.contains('ben')){turkce(d,d.textContent);cubuk.value=Math.min(8,++n);d.scrollIntoView({block:'nearest'})}}))).observe(liste_,{childList:true})};
