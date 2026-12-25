// Turist: otomatik seviye ve değişen sorular. Yakın cevaplar kabul edilir.
const ZOR=[
`Which city are you flying to after {sehir}?|{sehir} sonrasında hangi şehre uçacaksınız?|to,fly,london,izmir,home,next|After that I will fly home.
Do you have anything to declare, such as food or gifts?|Beyan edeceğiniz bir şey var mı?|no,yes,gift,food,nothing|No, I have nothing to declare.
How much money are you carrying for your {n}-day trip?|{n} günlük geziniz için ne kadar paranız var?|have,euro,dollar,card,about|I have about five hundred euros and a card.`,
`I am sorry, your room is not ready. Could you wait {n} minutes?|Odanız hazır değil. {n} dakika bekler misiniz?|yes,wait,problem,okay,no|No problem, I can wait in the lobby.
Would you prefer a sea view or a quiet room?|Deniz manzarası mı sessiz oda mı?|sea,view,quiet,prefer|I would prefer a quiet room, please.
Was there any problem with your room last night?|Dün gece odada sorun oldu mu?|no,yes,shower,noise,fine,problem|Yes, the shower did not work.`,
`I am afraid we have no {yemek} today. What would you like instead?|Bugün {yemek} yok. Yerine ne istersiniz?|have,like,soup,salad,pasta,instead,take|I will have the soup instead.
Do you have any food allergies?|Gıda alerjiniz var mı?|no,yes,allergic,nut,milk|Yes, I am allergic to nuts.
Would you like to pay together or separately?|Hesap birlikte mi ayrı mı?|together,separately,card,cash|We would like to pay separately, please.`,
`The metro is closed today. How would you like to get to {yer}?|Metro kapalı. {yer} için nasıl gideceksiniz?|bus,taxi,walk,take,by|I will take a taxi.
It is about {n} minutes on foot. Is that too far for you?|Yürüyerek {n} dakika. Uzak mı?|yes,no,far,walk,fine|No, it is fine. I like walking.
Could you tell me what you want to see there?|Orada ne görmek istiyorsunuz?|want,see,museum,park,to|I want to see the old buildings.`,
`We do not have that {urun} in your size. What would you like to do?|Bedeninizde {urun} yok. Ne yaparsınız?|order,another,color,try,no,can|Can you order it for me?
It costs {n} pounds. Is that within your budget?|{n} sterlin. Bütçenize uygun mu?|yes,no,expensive,cheap,discount,fine|It is a bit expensive. Is there a discount?
Why would you like to return this item?|Bunu neden iade etmek istiyorsunuz?|because,small,big,broken,want|I want to return it because it is too small.`].map(a=>a.split('\n').map(l=>l.split('|')));
const YER={sehir:['Paris','Rome','Berlin','Madrid'],n:['10','15','20','30'],yemek:['chicken','fish','steak'],yer:['the museum','the airport','the old town'],urun:['jacket','shirt','dress']};
const ZOR2=[
`Would you like something to eat with it?|Yanında bir şey yer misiniz?|cake,sandwich,no,yes,have|Yes, I would like a slice of cake.
Sorry, we have no oat milk today. Is regular milk all right?|Yulaf sütü yok. Normal süt olur mu?|yes,no,fine,black,okay|No problem, I will have it black.
How would you like to pay, and do you need a receipt?|Nasıl ödersiniz, fiş ister misiniz?|card,cash,receipt|By card, please. I do not need a receipt.`,
`What did you do last weekend?|Geçen hafta sonu ne yaptın?|went,visited,watched,played,did|I visited my family and watched a film.
What are your plans for next summer?|Gelecek yaz planın ne?|going,will,plan,want|I am going to visit the coast.
How has your life changed in the last few years?|Son yıllarda hayatın nasıl değişti?|have,changed,since,started|I have started a new job since last year.`,
`I am afraid the line is bad. Could you say your name again?|Hat kötü. Adınızı tekrar söyler misiniz?|name,is,sure,this|Sure, my name is Deniz.
When would be a good time for him to call you back?|Sizi ne zaman arasın?|after,before,morning,evening,tomorrow|Any time after five would be great.
Could you explain briefly why you are calling?|Neden aradığınızı kısaca anlatır mısınız?|calling,about,because,meeting|I am calling about our meeting on Friday.`,
`Have you taken any medicine for it?|Bunun için ilaç aldın mı?|yes,no,taken,took,medicine|Yes, I have taken a painkiller.
Do you have any allergies we should know about?|Bilmemiz gereken alerjin var mı?|no,yes,allergic,allergy|No, I do not have any allergies.
Could you describe how the pain changes during the day?|Ağrı gün içinde nasıl değişiyor?|worse,better,morning,night,when|It gets worse at night.`,
`Can you describe exactly what you can see?|Gördüğünü tam olarak anlatır mısın?|see,there,car,smoke,person|I can see two cars and some smoke.
Is the person awake and breathing?|Kişi uyanık mı, nefes alıyor mu?|yes,no,breathing,awake|Yes, he is awake and breathing.
Can you stay there until help arrives?|Yardım gelene kadar kalabilir misin?|yes,can,stay,wait|Yes, I will stay here and wait.`,
`What is something new you learned recently?|Son zamanlarda öğrendiğin yeni bir şey?|learned,learnt,how,recently|I recently learned how to cook soup.
Do you think technology makes our lives better? Why?|Teknoloji hayatı iyileştiriyor mu?|think,because,yes,no|I think it does because it saves time.
If you could live anywhere, where would you choose?|Her yerde yaşayabilsen nereyi seçerdin?|would,live,choose,because|I would live near the sea because it is calm.`].map(a=>a.split('\n').map(l=>l.split('|')));
md.lv=md.lv||{tur:md.tl||1,soh:1};
const SEV=['A1','A2','B1','B2','C1'],HARD={tur:ZOR,soh:ZOR2},BILGI={tur:['Turist Ol','Sen turistsin.'],soh:['Serbest Sohbet','Rahatça sohbet et.']};
const liste13=liste;liste=k=>{sev=md.sev||'A1';if(!HARD[k])return liste13(k);
 ekran(BILGI[k][0],BILGI[k][1]+' İlerledikçe sorular zorlaşır; tam cümle kuramasan bile dene, birlikte düzeltiriz! 🚀');
 el('p',`Seviyen: ${SEV[md.lv[k]-1]} 🌟`,'card');S[k].forEach(([ad],i)=>btn(ad,()=>basla_s(k,i),''))};
const basla13=basla_s;basla_s=(k,i)=>{if(!HARD[k])return basla13(k,i);const lv=md.lv[k];sev=SEV[lv-1];
 const secim={};for(const a in YER)secim[a]=mix(YER[a])[0];const doldur=t=>t.replace(/\{(\w+)\}/g,(_,a)=>secim[a]);
 const kolay=S[k][i][1].split('\n').map((l,n)=>({id:k+i+n,n,p:l.split('|')})),zor=HARD[k][i].map((p,n)=>({id:k+i+'z'+n,n:n+4,p}));
 const puan=x=>(md.q[x.id]?.n||0)+Math.random(),al=(h,c)=>[...h].sort((a,b)=>puan(a)-puan(b)).slice(0,c);
 const z=Math.min(3,lv-1);let sec=[...al(kolay,3-z),...al(zor,z)];
 // hatırlama sorusu: önce zorlandıkların, bazen de bildiklerin
 const eski=mix([...kolay,...zor].filter(x=>md.q[x.id])).sort((a,b)=>md.q[a.id].ok-md.q[b.id].ok);
 if(eski.length&&(!md.q[eski[0].id].ok||Math.random()<.5)){const e={...eski[0],tekrar:true},yer=sec.findIndex(x=>x.id===e.id);sec[yer<0?0:yer]=e}
 tur(k,i,sec.sort((a,b)=>a.n-b.n).map(x=>({...x,p:x.p.map(doldur)})),0,[])};
const tur13=tur;tur=(k,i,sec,n,sonuc)=>{const atla=HARD[k]&&n>=sec.length&&md.lv[k]<5&&sonuc.filter(x=>x.ok).length>=2;
 if(atla){md.lv[k]++;md_save()}tur13(k,i,sec,n,sonuc);
 if(atla)el('p',`Seviye atladın: ${SEV[md.lv[k]-1]} 🎉 Seninle gurur duyuyorum!`,'card');
 if(sec[n]?.tekrar)app.querySelector('h1').insertAdjacentHTML('afterend','<p class="card">🔁 Bakalım hatırlıyor musun?</p>')};
// Yazım hatasına tolerans: bir harflik fark kabul edilir
const benzer=(a,b)=>{if(a===b)return true;if(Math.min(a.length,b.length)<3||Math.abs(a.length-b.length)>1)return false;let i=0;while(a[i]===b[i])i++;
 return a.slice(i+1)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))};
const deg13=degerlendir;degerlendir=async(t,p)=>{const r=await deg13(t,p),kel=t.toLowerCase().match(/[a-z']+/g)||[];
 const hedef=(p[2]+' '+p[3]).toLowerCase().match(/[a-z']+/g)||[],anahtar=p[2].split(',');
 r.ilgili=r.ilgili||kel.some(w=>anahtar.some(a=>benzer(w,a)))||kel.filter(w=>hedef.some(h=>benzer(w,h))).length>=2;
 r.ok=r.ilgili;r.kisa=false;return r};

// Kim kimdir: sen ve uygulamanın rolü
const ROL={tur:[['yolcu','Pasaport görevlisi'],['misafir','Otel görevlisi'],['müşteri','Garson'],['turist','Yoldan geçen kişi'],['müşteri','Satış görevlisi']],
 soh:[['müşteri','Barista'],['kendin','Sam, yeni tanıştığın kişi'],['arayan kişi','Telefonu açan kişi'],['hasta','Klinik görevlisi'],['yardım isteyen','Acil çağrı görevlisi'],['kendin','Sohbet arkadaşın']]};
const tur20=tur;tur=(k,i,sec,n,sonuc)=>{tur20(k,i,sec,n,sonuc);const r=ROL[k]?.[i];if(!r||n>=sec.length)return;
 const soru=app.querySelector('p.card[lang=en]');soru.insertAdjacentHTML('beforebegin',`<p class="soft">🧑 Sen: <b>${r[0]}</b> · 📱 Uygulama: <b>${r[1]}</b></p>`);soru.textContent=r[1]+': '+soru.textContent};
// Seviyeyi A1'den yeniden başlatma
const sifirla=(f)=>{let emin=false;const b=btn('🔄 Seviyeyi sıfırla (A1)',()=>{if(!emin){emin=true;b.textContent='Emin misin? Sıfırlamak için tekrar dokun';return}f();md_save()},'chip')};
const liste20=liste;liste=k=>{liste20(k);if(k==='is')sifirla(()=>{md.il=1;md.soru={};liste('is')});
 else if(ROL[k])sifirla(()=>{md.lv[k]=1;Object.keys(md.q).filter(x=>x.startsWith(k)).forEach(x=>delete md.q[x]);liste(k)})};
