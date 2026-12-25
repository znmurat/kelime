// Ana ekran, kelime, sözlük, quiz ve gramer bölümleri
document.head.insertAdjacentHTML('beforeend',`<style>.pic{display:none}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.grid button{height:34vh;min-height:130px;margin:0;text-align:center;font-size:1.2rem}input{width:100%;min-height:52px;font-size:1.1rem;padding:10px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink)}.chip{display:inline-block;width:auto;margin:6px 6px 0 0}</style>`);
const esc=t=>String(t).replace(/[<>&]/g,'');
const allWords=()=>['A1','B','C'].flatMap(words);
const gp=load('kd-gramer');gp.q=gp.q||{};gp.done=gp.done||{};
function home(){retry=false;show('<h1>Dilingoo</h1><div class="grid" id="g"></div>');
 [['Kelime Öğrenme',vocab],['Cümle Kurma',lessons],['Sözlük',dict],['Quiz',quizMenu]].forEach(([t,f])=>g.append(btn(t,f,'')))}
let deck=[];
function vocab(){if(!deck.length)deck=mix(allWords());const w=deck.pop();
 show(`<div class="card"><h2 class="w" lang="en">${w.en}</h2><p class="tr">${w.tr}</p>${example(w)}</div>`);
 btn('Sonraki kelime',vocab);btn('Ana sayfa',home,'')}
let istek=0;
async function getir(url){let t;const sure=new Promise((_,red)=>t=setTimeout(()=>red(new Error('zaman aşımı')),8000));
 try{const r=await Promise.race([fetch(url),sure]);if(!r.ok)throw new Error('HTTP '+r.status);return await Promise.race([r.json(),sure])}finally{clearTimeout(t)}}
async function google(q,from,to){const v=await getir('https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl='+from+'&tl='+to+'&q='+encodeURIComponent(q));
 return{metin:v[0].map(x=>x[0]).join(''),dil:v[2]}}
async function memory(q,from,to){const v=await getir('https://api.mymemory.translated.net/get?q='+encodeURIComponent(q)+'&langpair='+from+'|'+to);
 if(Number(v.responseStatus)!==200||v.quotaFinished)throw new Error('MyMemory '+v.responseStatus);return{metin:v.responseData.translatedText}}
function dict(){show('<h1>Sözlük</h1><input id="ara" maxlength="240" placeholder="Kelime veya cümle yaz, Enter’a bas" aria-label="Çevrilecek metin">');
 const out=document.createElement('div');out.setAttribute('role','status');
 const low=t=>t.trim().toLocaleLowerCase('tr');
 const card=(baslik,metin)=>{const d=document.createElement('div');d.className='card';const b=document.createElement('p');b.className='soft';b.textContent=baslik;const p=document.createElement('p');p.className='tr';p.textContent=metin;d.append(b,p);out.append(d)};
 const cevir=async(from,to)=>{const q=ara.value.trim();if(!q)return;const no=++istek;out.textContent='Çevriliyor…';
  let sonuc,hata='';
  try{sonuc=await google(q,from,to);if(from==='auto'&&sonuc.dil==='tr')sonuc=await google(q,'tr','en')}
  catch(e){hata=e.message;
   const f=from!=='auto'?from:(/[çğıöşü]/i.test(q)?'tr':'en');
   try{sonuc=await memory(q,f,f==='tr'?'en':'tr')}catch(e2){hata+=' / '+e2.message}}
  if(no!==istek)return;out.textContent='';
  const yerel=allWords().find(w=>low(w.en)===low(q)||low(w.tr)===low(q));
  if(sonuc)card('Çeviri',sonuc.metin);
  if(yerel)card('Uygulama sözlüğü',yerel.en+' — '+yerel.tr);
  if(!sonuc)card('Çevrimiçi çeviri yapılamadı','İnternetini kontrol et. Hata: '+hata)};
 ara.onkeydown=e=>{if(e.key==='Enter')cevir('auto','tr')};
 btn('İngilizce → Türkçe',()=>cevir('en','tr'));btn('Türkçe → İngilizce',()=>cevir('tr','en'));
 app.append(out);btn('Ana sayfa',()=>{++istek;home()},'')}
function quizMenu(){show('<h1>Quiz</h1><p>Seviye seç, 20 kelime sorusu çöz.</p>');
 LEVELS.forEach(l=>btn(l[1],()=>{level=l;retry=false;round=mix(words(l[0])).slice(0,20);quiz(round)},''));btn('Ana sayfa',home,'')}

const TITLES=`İngilizcede cümle dizilimi|Kişi zamirleri|Am / Is / Are|Olumsuz ve soru cümleleri|A / An / The|Çoğul isimler|This / That / These / Those|Have / Has|Geniş zaman|Do / Does ile sorular|Şimdiki zaman|Can / Can't|There is / There are|Yer ve zaman edatları|Past Simple|Did / Didn't|Düzenli ve düzensiz fiiller|Was / Were|Will|Be going to|Karşılaştırmalar|Sayılabilen ve sayılamayan isimler|Some / Any / Much / Many|Past Continuous|Present Perfect giriş|Present Perfect ve Past Simple farkı|Present Perfect Continuous|Past Perfect|First Conditional|Second Conditional|Passive Voice giriş|Relative Clauses|Reported Speech giriş|Gerund ve Infinitive|Should / Must / Have to|Past Perfect Continuous|Future Continuous|Future Perfect|Third Conditional|Mixed Conditionals|Gelişmiş Passive Voice|Gelişmiş Reported Speech|Modal Perfect|Non-defining Relative Clauses|Inversion|Cleft Sentences|Participle Clauses|Advanced Conditionals|Subjunctive|Cümle birleştirme ve doğal ifadeler`.split('|');
// [ne işe yarar, kuruluş, olumlu/olumsuz/soru, örnekler, sık hata, sorular: türkçe|cümle [cevap]|yanlışlar]
const L=[
['İngilizcede sözcüklerin sırasını bilmek doğru cümle kurmanın ilk adımıdır.','Özne + Fiil + Nesne. Türkçede fiil sondadır, İngilizcede özneden hemen sonra gelir.','Olumlu: I like tea. Olumsuz: I don’t like tea. Soru: Do you like tea?','I play football. — Futbol oynarım.','Yanlış: I tea like. Doğru: I like tea.',
`Çay severim.|I [like] tea.|likes,liking,to like
Onlar müzik dinler.|They [listen] to music.|listens,listening,to listen
O elma yer.|She [eats] apples.|eat,eating,to eat
Biz İngilizce öğreniriz.|We [learn] English.|learns,learning,to learn
Ali kitap okur.|Ali [reads] books.|read,reading,to read
Ben kahve içerim.|I [drink] coffee.|drinks,drinking,to drink
Köpekler hızlı koşar.|Dogs [run] fast.|runs,running,to run
Annem yemek pişirir.|My mother [cooks] food.|cook,cooking,to cook`],
['Kişi zamirleri isimlerin yerini tutar ve cümlenin öznesi olur.','I (ben), you (sen/siz), he (o, erkek), she (o, kadın), it (o, cansız/hayvan), we (biz), they (onlar).','Zamir + fiil: He is here. He isn’t here. Is he here?','She is my sister. — O benim kız kardeşim.','Yanlış: Me am happy. Doğru: I am happy.',
`Ben mutluyum.|[I] am happy.|Me,My,Mine
O (erkek) bir doktor.|[He] is a doctor.|Him,His,They
O (kadın) evde.|[She] is at home.|Her,Hers,They
O (kedi) aç.|[It] is hungry.|Its,They,We
Biz arkadaşız.|[We] are friends.|Us,Our,He
Onlar okulda.|[They] are at school.|Them,Their,He
Sen çok naziksin.|[You] are very kind.|Your,Yours,He
Ben hazırım.|[I] am ready.|Me,My,She`],
['Am, is, are “-dır, -im, -sin” anlamı verir.','I am; he, she, it is; we, you, they are.','Olumlu: He is tall. Olumsuz: He isn’t tall. Soru: Is he tall?','I am a student. — Ben öğrenciyim.','Yanlış: She happy. Doğru: She is happy.',
`Ben öğrenciyim.|I [am] a student.|is,are,be
O uzun boylu.|He [is] tall.|am,are,be
Biz yorgunuz.|We [are] tired.|am,is,be
Hava soğuk.|The weather [is] cold.|am,are,be
Onlar evde.|They [are] at home.|am,is,be
Sen geç kaldın.|You [are] late.|am,is,be
Annem öğretmen.|My mother [is] a teacher.|am,are,be
Kitaplar yeni.|The books [are] new.|am,is,be`],
['Bir şeyin öyle olmadığını söylemek veya soru sormak için kullanılır.','Olumsuzda am/is/are sonrasına not gelir. Soruda am/is/are başa alınır.','Olumlu: You are ready. Olumsuz: You aren’t ready. Soru: Are you ready?','Is she a nurse? — O hemşire mi?','Yanlış: You are ready? (yazıda) Doğru: Are you ready?',
`Hazır mısın?|[Are] you ready?|Is,Am,Do
O hemşire mi?|[Is] she a nurse?|Are,Am,Does
Ben geç mi kaldım?|[Am] I late?|Is,Are,Do
O mutlu değil.|He [isn't] happy.|aren't,don't,amn't
Onlar burada değil.|They [aren't] here.|isn't,don't,amn't
Ben aç değilim.|I [am not] hungry.|is not,are not,do not
Biz meşgul değiliz.|We [aren't] busy.|isn't,don't,amn't
Kapı açık mı?|[Is] the door open?|Are,Am,Does`],
['A/an “bir” demektir; the belirli bir şeyi anlatır.','Ünsüz sesle a, ünlü sesle an. Bilinen veya tek olan şeyle the.','I have a dog. I don’t have a dog. Do you have a dog?','The moon is bright. — Ay parlak.','Yanlış: a apple. Doğru: an apple.',
`Bir kedim var.|I have [a] cat.|an,two,many
Bu bir elma.|This is [an] apple.|a,two,many
O bir mühendis.|He is [an] engineer.|a,two,many
Güneş sıcak.|[The] sun is hot.|An,Two,Many
Bir şemsiye istiyorum.|I want [an] umbrella.|a,two,many
O bir öğretmen.|She is [a] teacher.|an,two,many
Bir saat bekledik.|We waited [an] hour.|a,two,many
Bir üniversitede okuyor.|He studies at [a] university.|an,two,many`],
['Birden fazla kişi veya nesneden söz etmek için kullanılır.','Genelde -s; s, x, ch, sh sonrası -es; ünsüz + y → -ies. Bazıları düzensizdir.','There are two cars. There aren’t two cars. Are there two cars?','three children — üç çocuk','Yanlış: two childs. Doğru: two children.',
`İki arabam var.|I have two [cars].|car,cares,caries
Üç kutu var.|There are three [boxes].|box,boxs,boxies
İki bebek uyuyor.|Two [babies] are sleeping.|baby,babys,babyes
Beş çocuk oynuyor.|Five [children] are playing.|child,childs,childrens
İki adam bekliyor.|Two [men] are waiting.|man,mans,mens
Dört otobüs geldi.|Four [buses] came.|bus,buss,busies
Dişlerim beyaz.|My [teeth] are white.|tooth,tooths,teeths
Üç şehir gördük.|We saw three [cities].|city,citys,cityes`]];
const TYPES=['mc','fill','order','build','tf'];
function lessons(){show('<h1>Cümle Kurma</h1>');btn('Ana sayfa',home,'');
 if(gp.run)btn('Kaldığın yerden devam et',ex);
 TITLES.forEach((t,n)=>{if(n===0||n===14||n===25||n===35||n===44)app.insertAdjacentHTML('beforeend',`<h2>${{0:'A1',14:'A2',25:'B1',35:'B2',44:'C1'}[n]}</h2>`);
  const b=btn(`${n+1}. ${t}${L[n]?(gp.done[n]!=null?` (son: %${gp.done[n]})`:''):' — Yakında'}`,()=>intro(n),'');b.disabled=!L[n]})}
const rule=n=>{const[a,b,c,d,e]=L[n];return`<div class="card"><p><b>Ne işe yarar?</b> ${a}</p><p><b>Nasıl kurulur?</b> ${b}</p><p><b>Yapılar:</b> <span lang="en">${c}</span></p><p><b>Örnek:</b> ${d}</p><p><b>Sık hata:</b> ${e}</p></div>`};
function intro(n){show(`<h1>${TITLES[n]}</h1>${rule(n)}`);btn('Alıştırmaya başla',()=>begin2(n));btn('Ders listesi',lessons,'')}
const item=(n,k)=>{const[tr,s,w]=L[n][5].split('\n')[k].split('|'),ans=s.match(/\[(.*)\]/)[1],put=x=>s.replace(/\[.*\]/,x);return{tr,ans,en:put(ans),gap:put('_____'),wr:w.split(','),put}};
function begin2(n){const all=mix(L[n][5].split('\n').flatMap((_,k)=>TYPES.map(t=>`${n}:${k}:${t}`)));
 const fresh=all.filter(id=>!gp.q[id]),old=all.filter(id=>gp.q[id]).sort((a,b)=>gp.q[a].ok-gp.q[b].ok||gp.q[a].t-gp.q[b].t);
 const c=Math.min(fresh.length,20-Math.min(4,old.length));run(n,mix([...fresh.slice(0,c),...old.slice(0,20-c)]))}
function run(n,ids){gp.run={n,ids,i:0,wrong:[]};save('kd-gramer',gp);ex()}
function ex(){const r=gp.run;if(r.i>=r.ids.length)return done();
 const id=r.ids[r.i],[n,k,type]=id.split(':'),x=item(+n,+k);
 const head={mc:'Doğru İngilizce cümleyi seç',fill:'Boşluğu doldur',order:'Kelimeleri sıraya diz',build:'İngilizce cümleyi kur (fazla kelimeler var)',tf:'Bu cümle doğru mu?'}[type];
 const shown=type==='tf'&&Math.random()<.5?x.put(x.wr[0]):x.en;
 show(`<p><b>Soru ${r.i+1}/${r.ids.length}</b></p><progress value="${r.i+1}" max="${r.ids.length}"></progress><div class="card"><p class="soft">${head}</p><p class="tr">${x.tr}</p>${type==='fill'?`<p lang="en">${x.gap}</p>`:''}${type==='tf'?`<p lang="en">${shown}</p>`:''}</div>`);
 const answer=(ok,yakin)=>{app.querySelectorAll('button,.chip').forEach(b=>b.disabled=true);
  gp.q[id]={ok,t:Date.now(),c:(gp.q[id]?.c||0)+1};if(!ok)r.wrong.push(id);r.i++;save('kd-gramer',gp);
  app.insertAdjacentHTML('beforeend',`<div class="card" role="status"><b>${yakin?'👏 Çok yakın, kabul! Doğru hali aşağıda.':ok?'🔥 Harikasın!':'💛 Az kaldı! Doğrusuna bak, yapabilirsin.'}</b><p lang="en">${x.en}</p><p class="soft">${L[n][1]}</p></div>`);
  btn('Devam et',ex).scrollIntoView({block:'nearest'})};
 if(type==='order'||type==='build'){const want=x.en.split(' '),picked=[];
  const out=document.createElement('p');out.className='card';out.lang='en';out.textContent='…';app.append(out);
  mix(type==='build'?[...want,...x.wr.slice(0,2)]:want).forEach(word=>{const b=btn(word,()=>{b.disabled=true;picked.push([word,b]);out.textContent=picked.map(p=>p[0]).join(' ')},'chip')});
  btn('Son kelimeyi geri al',()=>{const p=picked.pop();if(p)p[1].disabled=false;out.textContent=picked.map(q=>q[0]).join(' ')||'…'},'');
  btn('Kontrol et',()=>{if(picked.length){const v=picked.map(p=>p[0]),tam=v.join(' ')===x.en,f=v.map((s,j)=>s===want[j]?-1:j).filter(j=>j>=0),komsu=v.length===want.length&&f.length===2&&f[1]===f[0]+1&&v[f[0]]===want[f[1]]&&v[f[1]]===want[f[0]],bir=Math.abs(v.length-want.length)===1&&want.length>2&&(v.length<want.length?want.some((_,j)=>want.filter((_,m)=>m!==j).join(' ')===v.join(' ')):v.some((_,j)=>v.filter((_,m)=>m!==j).join(' ')===x.en));answer(tam||komsu||bir,!tam&&(komsu||bir))}})}
 else if(type==='tf'){btn('Doğru',()=>answer(shown===x.en),'');btn('Yanlış',()=>answer(shown!==x.en),'')}
 else mix([x.ans,...x.wr]).forEach(o=>btn(type==='mc'?x.put(o):o,()=>answer(o===x.ans),''));
 btn('Ders listesi',lessons,'')}
function done(){const{n,ids,wrong}=gp.run,score=Math.round(100*(ids.length-wrong.length)/ids.length);gp.done[n]=score;delete gp.run;save('kd-gramer',gp);
 show(`<h1>Ders sonu</h1><p class="tr">Doğru: ${ids.length-wrong.length}, tekrar edilecek: ${wrong.length}</p><p>Her denemede güçleniyorsun! 💪</p>`+(wrong.length?'<h2>Konuyu tekrar edelim</h2>'+rule(n)+[...new Set(wrong.map(id=>item(n,+id.split(':')[1]).en))].map(s=>`<p lang="en">${s}</p>`).join(''):''));
 if(wrong.length)btn('Yanlışları yeniden çöz',()=>run(n,mix(wrong)));btn('Yeni alıştırma',()=>begin2(n),'');btn('Ders listesi',lessons,'')}
home();
