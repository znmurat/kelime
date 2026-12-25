// İş görüşmesi: sohbet biçiminde, seviyesi ilerleyen ve hatırlayan simülasyon
document.head.insertAdjacentHTML('beforeend',`<style>
.sohbet{display:flex;flex-direction:column;gap:8px;padding-bottom:8px}
.msg{max-width:85%;padding:10px 14px;border-radius:20px;white-space:pre-line;overflow-wrap:anywhere}
.ik{align-self:flex-start;background:#252b3b;border-bottom-left-radius:4px}.ben{align-self:flex-end;background:#c9a6f7;color:#25104a;border-bottom-right-radius:4px}
.koc{align-self:center;background:#fff2bd;color:#3b2d00;text-align:center}
.msg button{display:inline-block;width:auto;min-height:36px;margin:6px 6px 0 0;padding:4px 10px;font-size:.85rem}
.yaz{position:sticky;bottom:0;background:#08090d;padding:6px 0}.yaz textarea{min-height:60px}
</style>`);
// Her aşama: kolaydan zora 4 soru. İngilizce|Türkçe|anahtar|örnek
const ASAMA=`Hello! How are you today?|Bugün nasılsın?|good,fine,great,well,thank|I am fine, thank you.
Welcome! Did you find us easily?|Bizi kolay buldun mu?|yes,no,easy,thank|Yes, it was easy, thank you.
It is nice to meet you. How was your journey here?|Yolculuğun nasıldı?|good,journey,bus,was,fine|It was fine. I came by bus.
Before we begin, how are you feeling about today?|Bugün nasıl hissediyorsun?|feel,excited,nervous,happy|I feel a little nervous but very excited.

What is your name and your job?|Adın ve işin ne?|am,name,student,work|My name is Deniz. I am a student.
Can you tell me about yourself?|Kendinden bahseder misin?|am,work,study,worked|I am a teacher. I worked in a school for two years.
Walk me through your background.|Geçmişini anlatır mısın?|studied,worked,experience,years|I studied business and then worked in sales for two years.
How would your background help you succeed in this role?|Geçmişin bu rolde nasıl yardımcı olur?|experience,help,because,skills|My experience helps me because I understand customers well.

Do you like {s}?|Bu sektörü seviyor musun?|yes,like,love|Yes, I like it very much.
Why do you want this job?|Bu işi neden istiyorsun?|because,want,like,learn|I want this job because I like helping people.
Why do you want to work for our company?|Neden bizim şirket?|because,company,grow,team|I want to join because your company helps people grow.
What value would you bring to our company in your first months?|İlk aylarda ne katarsın?|would,will,bring,help|I would bring energy and help the team improve its service.

Have you worked before?|Daha önce çalıştın mı?|yes,no,worked,job|Yes, I worked in a shop.
What did you do in your last job?|Son işinde ne yaptın?|worked,helped,was,did,made|I helped customers and managed the orders.
What achievement are you most proud of?|En gurur duyduğun başarın ne?|proud,achieved,improved,finished|I am proud that I improved our customer service.
Describe a time you solved a difficult problem at work or school.|Zor bir sorunu çözdüğün anı anlat.|problem,solved,was,had|We had a late project, so I made a plan and solved it.

What are you good at?|Neyde iyisin?|good,can,am|I am good at teamwork.
What are your strengths?|Güçlü yönlerin neler?|good,strong,am,strength|My strength is communication.
What is one weakness you are working on?|Üzerinde çalıştığın zayıf yönün ne?|weakness,improve,working,sometimes|Sometimes I am shy, so I am practising public speaking.
Tell me about a time you received criticism. How did you respond?|Eleştiri aldığın bir anı anlat.|feedback,listened,learned,improved|My manager gave me feedback. I listened and improved my work.

Can you work in a team?|Takımda çalışabilir misin?|yes,can,team|Yes, I can work in a team.
How do you work with other people?|Başkalarıyla nasıl çalışırsın?|team,help,listen,talk|I listen to others and help my team.
How do you handle stress and deadlines?|Stresi nasıl yönetirsin?|plan,calm,first,organise,stress|I stay calm and plan the most important tasks first.
Describe a conflict with a colleague and how you resolved it.|Bir iş arkadaşıyla anlaşmazlığı anlat.|talked,listened,resolved,agreed|We disagreed, so we talked calmly and agreed on a plan.

When can you start?|Ne zaman başlayabilirsin?|start,now,week,month,tomorrow|I can start next week.
What salary would you like?|Ne kadar maaş istersin?|salary,like,month|I would like a fair salary for this job.
What are your salary expectations?|Maaş beklentin nedir?|salary,expect,around,market|I expect a salary around the market average.
Our offer may be lower than you expect. How would you respond?|Teklif düşük olursa ne dersin?|would,discuss,open,consider|I would be open to discussing it and the other benefits.

Do you have a question for me?|Bana sorun var mı?|what,when,how,yes,no|What time does work start?
What would you like to know about the job?|İş hakkında ne bilmek istersin?|what,how,is,training|Is there any training for new people?
Do you have any questions about the team?|Ekiple ilgili sorun var mı?|what,how,team|How big is the team?
What questions do you have about success in this role?|Bu rolde başarıyla ilgili sorun?|how,what,success|How do you measure success in the first six months?`.split('\n\n').map(a=>a.split('\n').map(l=>l.split('|')));
const SEKTOR={'Teknoloji':'technology','Turizm':'tourism','Sağlık':'healthcare','Eğitim':'education','Perakende':'retail'};
const GAZ=['Harikasın! 🔥 Tam bir aday gibi konuştun.','Süper! 💪 Özgüvenin cümlene yansıdı.','Mükemmel! 🌟 Bu cevapla dikkat çekersin.','Bravo! 🚀 Her cevapta daha iyiye gidiyorsun.'];
const ISIK=['Sorun değil 💡 Her deneme seni hedefe yaklaştırıyor. Yapabilirsin!','Denemen bile cesaret ister ✨ Şimdi birlikte düzeltelim.','Az kaldı! 🌱 Hata, öğrendiğin yerdir.'];
const sec1=a=>a[Math.random()*a.length|0];
md.cv=md.cv||{};md.il=md.il||1;md.soru=md.soru||{};
function ogren(t){const c=md.cv,bul=(k,r,g=1)=>{const m=t.match(r);if(m&&c[k]!==m[g]){c[k]=m[g];return true}return false},yeni=[];
 if(bul('is',/\b(?:i am|i'm|worked as|work as|i was)\s+(?:an? )?((?:[a-z]+ )?(?:developer|engineer|teacher|nurse|waiter|waitress|manager|designer|student|cashier|receptionist|accountant|assistant|intern|driver|chef|salesperson|doctor|technician|guide))\b/i))yeni.push('is');
 if(bul('yil',/\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten) years?\b/i))yeni.push('yil');
 if(bul('yer',/\b(?:at|for) ([A-Z][A-Za-z0-9&]+(?: [A-Z][A-Za-z]+)?)/))yeni.push('yer');
 if(bul('guc',/\b(teamwork|communication|leadership|problem[- ]solving|creativity)\b/i))yeni.push('guc');
 return yeni}
const TAKIP={is:c=>[`You mentioned you are or were a ${c.is}. What is the hardest part of that role?`,`${c.is} olmanın en zor yanı ne?`,'hardest,difficult,because,is','The hardest part is managing my time.'],
 yil:c=>[`${c.yil[0].toUpperCase()+c.yil.slice(1)} years, nice. What did you learn in that time?`,'Bu sürede ne öğrendin?','learned,learnt,how','I learned how to work with people.'],
 yer:c=>[`Tell me more about your time at ${c.yer}. What did you do there?`,'Orada ne yaptın?','worked,was,did,helped,made','I helped customers there.'],
 guc:c=>[`You talked about ${c.guc}. Can you give me a real example?`,'Gerçek bir örnek verebilir misin?','example,when,once,team','For example, once I helped my team finish a project.']};
function giris(){ekran('İş Görüşmesi','Gerçek bir mülakat gibi: tanışma, deneyim, davranış soruları, maaş ve senin soruların. İpucu: deneyim anlatırken Durum → Görev → Eylem → Sonuç sırasını kullan.');
 el('p',`Seviyen: ${['A1','A2','B1','B2','C1'][md.il-1]} · Başarılı oldukça zorlaşır.`,'card');
 el('p','Sektör','soft');const s=el('select','');Object.keys(SEKTOR).forEach(k=>s.add(new Option(k,k)));s.value=md.sektorTr||'Teknoloji';s.onchange=()=>{md.sektorTr=s.value;md_save()};
 const cv=Object.values(md.cv);if(cv.length){el('p','Senden öğrendiklerim: '+cv.join(', '),'soft');btn('Bilgilerimi unut',()=>{md.cv={};md_save();giris()},'chip')}
 btn('Görüşmeye başla',()=>gorusme(s.value),'main')}
function gorusme(sektorTr){ekran('Görüşme · '+sektorTr,'',giris);const liste=el('div','','sohbet'),alt=el('div','','yaz');
 nav.style.display='none';
 let iyi=0,toplam=0,seri=0,cevapSayisi=0;const sorulan=new Set();
 const balon=(t,cls)=>{const d=document.createElement('div');d.className='msg '+cls;d.textContent=t;liste.append(d);d.scrollIntoView({block:'nearest'});return d};
 const dugme=(yer,t,f)=>{const b=document.createElement('button');b.textContent=t;b.onclick=f;yer.append(b);return b};
 const ik=(q,sonra)=>{const y=balon('yazıyor…','ik');setTimeout(()=>{if(!y.isConnected)return;y.textContent=q[0];dugme(y,'Türkçe',e=>{e.target.replaceWith(document.createElement('br'),q[1])});dugme(y,'🔊',()=>oku(q[0]));y.scrollIntoView({block:'nearest'});sonra&&sonra()},700)};
 const kuyruk=ASAMA.map((_,i)=>i);
 const soruSec=i=>{const aday=[[0,1],[0,1],[1,2],[2,3],[2,3]][md.il-1];const j=[...aday].sort((a,b)=>(md.soru[i+':'+a]||0)-(md.soru[i+':'+b]||0)||Math.random()-.5)[0];md.soru[i+':'+j]=(md.soru[i+':'+j]||0)+1;const q=[...ASAMA[i][j]];q[0]=q[0].replace('{s}',SEKTOR[sektorTr]);return q};
 const takipler=[];
 function siradaki(){const q=takipler.shift()||(kuyruk.length?soruSec(kuyruk.shift()):null);if(!q)return bitir();ik(q,()=>sor(q))}
 function sor(q,tekrar){alt.textContent='';const box=document.createElement('textarea');box.placeholder='İngilizce cevabını yaz';box.setAttribute('aria-label','Cevabın');alt.append(box);
  const R=window.Android||window.SpeechRecognition||window.webkitSpeechRecognition;
  if(R)dugme(alt,'🎤',()=>{hedef=box;if(window.Android)return Android.listen();const r=new (window.SpeechRecognition||window.webkitSpeechRecognition)();r.lang='en-US';r.onresult=e=>box.value=e.results[0][0].transcript;r.start()});
  dugme(alt,'İpucu',()=>balon('İpucu: '+q[3],'koc'));
  dugme(alt,'Gönder ➤',async()=>{const t=box.value.trim();if(!t)return;alt.textContent='';balon(t,'ben');const onceki=sev;sev=['A1','A2','B1','B2','C1'][md.il-1];const r=await degerlendir(t,q);sev=onceki;if(!liste.isConnected)return;
   const yeni=ogren(t);if(!tekrar)toplam++;cevapSayisi++;
   if(r.ok){if(!tekrar)iyi++;seri++;balon(sec1(GAZ),'koc');if(r.duzelt||r.hata.some(h=>!/^(Yazım|Dil bilgisi) hatası/.test(h)))balon('Küçük bir ipucu ✨'+(r.duzelt?'\nDaha doğrusu: '+r.duzelt:'')+r.hata.filter(h=>!/^(Yazım|Dil bilgisi) hatası/.test(h)).map(h=>'\n'+h).join(''),'koc');
    if(seri>=2&&md.il<5){md.il++;seri=0;balon(`Seviye atladın: ${['A1','A2','B1','B2','C1'][md.il-1]} 🎉 Sorular biraz zorlaşacak.`,'koc')}}
   else{seri=0;let m=sec1(ISIK);const n_=r.hata.filter(h=>!/^(Yazım|Dil bilgisi) hatası/.test(h));if(n_.length)m+='\n\n'+n_.join('\n');if(r.duzelt)m+='\nDoğrusu: '+r.duzelt;if(r.kisa)m+=`\nBiraz daha uzun anlat (en az ${r.min} kelime).`;m+='\nÖrnek: '+q[3];balon(m,'koc')}
   yeni.forEach(k=>{if(!sorulan.has(k)&&takipler.length<2){sorulan.add(k);takipler.push(TAKIP[k](md.cv))}});md_save();
   const devam=()=>{alt.textContent='';ik([sec1(['I see, thank you.','Thank you for sharing that.','Okay, good to know.','Interesting, thank you.']),'Anladım, teşekkürler.'],siradaki)};
   if(r.ok)devam();else{dugme(alt,'Tekrar dene',()=>sor(q,true));dugme(alt,'Devam et ➤',devam)}});
  alt.scrollIntoView({block:'nearest'})}
 function bitir(){md.done++;md_save();const y=Math.round(100*iyi/toplam);ik(['Thank you for your time. We will be in touch soon!','Zaman ayırdığın için teşekkürler. Yakında dönüş yapacağız!'],()=>{
  balon(`Görüşme bitti 👏\n${toplam} sorunun ${iyi} tanesinde ilk denemede başarılıydın (%${y}).\n`+(y>=70?'Harika bir performans! Bu özgüvenle gerçek görüşmeye hazırlanıyorsun.':'Başladığın için gurur duy. Bir tur daha yaptığında farkı göreceksin; yapabilirsin! 💡'),'koc');
  dugme(alt,'Yeni görüşme',()=>gorusme(sektorTr));dugme(alt,'Menüye dön',()=>{nav.style.display='';menu()});alt.scrollIntoView({block:'nearest'})})}
 const ad=me.name==='Öğrenci'?'':', '+me.name,c=md.cv;
 ik([`Hello${ad}! I am Emma, and I will interview you today.`+(c.is?` I remember you told me about being a ${c.is}.`:''),'Merhaba! Ben Emma, bugün görüşmeni ben yapacağım.'],siradaki)}
const liste9=liste;liste=k=>k==='is'?giris():liste9(k);
const show10=show;show=h=>{nav.style.display='';show10(h)};
