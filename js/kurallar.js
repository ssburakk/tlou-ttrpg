// Kural motoru. Ekrana dokunmaz; test/kurallar.test.js ile denenir.
const rasgele=n=>{const m=Math.floor(4294967296/n)*n,a=new Uint32Array(1);do crypto.getRandomValues(a);while(a[0]>=m);return 1+a[0]%n};
let ZAR=rasgele; // testler sabit zar verebilsin diye değiştirilebilir
const kademe=(c,n)=>+(c.up?.[n]||0);
const kopya=o=>JSON.parse(JSON.stringify(o));
const maxHP=c=>[25,50,75,100][kademe(c,'Life')];
const aletSev=c=>1+kademe(c,'Workbench');
const zarTipi=(c,s)=>UP.some(x=>x.die===s&&kademe(c,x.n))?12:10;
const temelMod=(c,s)=>(+c.base[s]||0)+kademe(c,UP.find(x=>x.mod===s).n);
const giyili=(c,n)=>!!(c.ekip?.[n]&&c.giy?.[n]);
const silahlar=c=>Object.entries(c.silah||{}).map(([id,w])=>({id,...w})).sort((a,b)=>(a.sira||0)-(b.sira||0));
const gel=(w,g)=>+(w.gel?.[g]||0);
const yakinMi=n=>!W[n][1];

// Bir skill'e şu an etki eden bütün bonuslar: [[ad, değer]]
function bonuslar(c,s){
  const r=[['Skill',temelMod(c,s)]];
  if(s===EL&&giyili(c,'Body Armor'))r.push(['Body Armor',-3]);
  if(s===IN&&giyili(c,'Combat Helmet'))r.push(['Combat Helmet',-2]);
  if(s===MA&&silahlar(c).some(w=>w.ad==='Hammer / Wrench'&&kalan(c,w)>0))r.push(['Hammer / Wrench',1]);
  for(const y of c.yara||[]){const e=yaraBul(y)?.[2]||{};if(e.mod?.[s])r.push([y,e.mod[s]]);if(e.hepsi)r.push([y,e.hepsi])}
  return r}
const yaraBul=ad=>[...YARA.yakin,...YARA.uzak].find(y=>y[0]===ad);
const toplamMod=(c,s)=>bonuslar(c,s).reduce((a,b)=>a+b[1],0);
// Avantaj ve dezavantaj birbirini götürür
function egilim(c,s,o={}){
  let a=o.av>0?1:0,d=o.av<0?1:0;const n=[];
  if(o.karanlik){if(kademe(c,'Night Vision')&&s===IN){a=1;n.push('Night Vision')}else if(!c.ekip?.Flashlight&&[IN,SU,AI,SC,MA].includes(s)){d=1;n.push('Karanlık')}}
  if((c.yara||[]).includes('Cracked Ribs')){d=1;n.push('Cracked Ribs')}
  return{av:a-d,n}}

// o: av, dc, karanlik, gizli, ilham, siper, ek:[[ad,değer]], eski (avantaj için saklanan zar)
function skillAt(c,s,o={}){
  const d=zarTipi(c,s),e=egilim(c,s,o),at=[ZAR(d)];
  if(o.eski){at.unshift(o.eski);e.av=1}else if(e.av)at.push(ZAR(d));
  const sec=e.av>0?Math.max(...at):e.av<0?Math.min(...at):at[0];
  const b=bonuslar(c,s).concat(o.ek||[]);
  if(o.gizli&&kademe(c,'Cold Blooded'))b.push(['Cold Blooded',kademe(c,'Cold Blooded')]);
  if(o.ilham&&c.ilham){b.push(['İlham',3]);c.ilham=0}
  if(o.siper)b.push(['Siper',o.siper]);
  const ad=kademe(c,'Adrenaline Rush');if(ad&&c.hp<=10)b.push(['Adrenaline Rush',ZAR([4,6,8][ad-1])]);
  const top=sec+b.reduce((x,y)=>x+y[1],0),krit=sec===d?1:sec===1?-1:0;
  const r={s,d,at,sec,av:e.av,neden:e.n,bonus:b.filter(x=>x[1]||x[0]==='Skill'),top,krit};
  if(o.dc){r.dc=o.dc;r.ok=krit>0||(krit===0&&top>=o.dc)}
  return r}

function zarla(f){const at=[];let t=0;for(const p of f.split('+')){const[n,d]=p.split('d').map(Number);for(let i=0;i<n;i++){const v=ZAR(d);at.push([d,v]);t+=v}}return{f,at,t}}

const enCok=f=>f.split('+').reduce((a,p)=>{const[n,d]=p.split('d');return a+n*d},0);

// ---- silah ----
function etki(w){const r={aim:0,ops:0,add:[]};for(const[g,t]of WU[w.ad]||[]){const l=gel(w,g);if(!l)continue;const e=t[l-1][3]||{};if(e.f)r.f=e.f;if(e.ig)r.ig=e.ig;if(e.x2)r.x2=1;if(e.add)r.add.push(e.add);r.aim+=e.aim||0;r.ops=Math.max(r.ops,e.sight||0)}r.aim+=r.ops;return r}
function formul(c,w){const k=kademe(c,'Bloody Knuckles'),e=etki(w);let f=e.f||W[w.ad][0];if(w.ad==='El (yumruk)'&&k)f='1d'+[8,10,12][k-1];return[f,...e.add].join('+')}
const basamak=(dizi,l)=>dizi[Math.min(l,dizi.length-1)];
const kapasite=w=>basamak(ATES[w.ad].kap,gel(w,'Capacity')||gel(w,'Clip Capacity'));
const atisHizi=w=>basamak(ATES[w.ad].fr,gel(w,'Fire Rate')||gel(w,'Draw Speed'));
const dolum=w=>{const v=basamak(ATES[w.ad].dol,gel(w,'Reload Speed')||gel(w,'Speed Reload'));return v==='tam'?kapasite(w):v};
const zirhDel=w=>gel(w,'Armor Piercing')?'Otomatik':(ATES[w.ad]||YAKIN[w.ad]).ap;
const dayMax=(c,w)=>YAKIN[w.ad]?.dur?YAKIN[w.ad].dur+kademe(c,'Durable'):Infinity;
const kalan=(c,w)=>w.kirik?0:Math.max(0,dayMax(c,w)-(w.kul||0));
const vurusSayisi=c=>[1,2,3,3][kademe(c,'Fighter')];
const YUMRUK={id:'el',ad:'El (yumruk)'};
const silahBul=(c,id)=>id==='el'?{...YUMRUK,gel:c.elgel||{}}:c.silah?.[id];

function doldur(c,id){const w=silahBul(c,id),m=W[w.ad][1],var_=c.mermi?.[m]||0,bos=kapasite(w)-(w.sarjor||0);
  if(bos<=0)return{hata:'Şarjör zaten dolu'};if(!var_)return{hata:'Çantanda '+m+' yok'};
  const n=Math.min(bos,var_,dolum(w));w.sarjor=(w.sarjor||0)+n;c.mermi[m]=var_-n;return{n,m}}

// o: skillAt seçenekleri + cift, baski, ok, infected, orta, ucuncu, sise
function saldir(c,id,o={}){
  const w=silahBul(c,id);if(!w)return{hata:'Silah bulunamadı'};
  const y=yakinMi(w.ad),A=ATES[w.ad],not=[];
  if(!y&&A.s==='long'&&(c.yara||[]).includes('Broken Arm'))return{hata:'Broken Arm: iki elli silah kullanamazsın'};
  if(y){if(kalan(c,w)<=0)return{hata:w.ad+' kırık'}}
  else if(o.ok){if(!(c.at?.[o.ok]>0))return{hata:o.ok+' yok'};c.at[o.ok]--}
  else{const h=(A.harca||1)*(o.cift?2:1)*(o.baski?2:1);if((w.sarjor||0)<h)return{hata:h>1?`Bu atış ${h} mermi ister, şarjörde ${w.sarjor||0} var`:'Şarjör boş, önce doldur'};w.sarjor-=h}
  const e=etki(w),ek=[...(o.ek||[])];if(!y&&e.aim)ek.push([w.ad,e.aim]);
  const isabet=skillAt(c,y?BR:AI,{...o,ek});
  const vur=isabet.krit>=0&&isabet.ok!==false;
  if(y&&dayMax(c,w)!==Infinity){w.kul=(w.kul||0)+1;
    if(isabet.krit<0){w.kirik=1;not.push(w.ad+' kırıldı')}
    else if(kalan(c,w)<=0)not.push(w.ad+' bu vuruşla kırıldı')}
  else if(!y&&isabet.krit<0)not.push('Tehlikeli ıska: sen ya da bir yoldaşın zarar görebilir');
  let hasar=null;
  if(isabet.krit>0&&w.ad==='Golf Club'){w.kirik=1;not.push('Hedef anında ölür, Golf Club parçalanır')}
  else if(vur){
    let f=formul(c,w);if(o.sise&&w.ad==='El (yumruk)'&&c.tw){f+='+1d4';c.twk=(c.twk||0)+1;if(c.tw==='Bottle'||c.twk>=3){not.push((c.tw==='Bottle'?'Şişe':'Tuğla')+' parçalandı');c.tw='';c.twk=0}}
    hasar=zarla(f);hasar.carp=[];let t=hasar.t;
    const x=(ad,k)=>{t=Math.floor(t*k);hasar.carp.push([ad,k])};
    if(e.x2)x('Power',2);
    if(o.ok){const z=zarla(OK[o.ok]);hasar.at.push(...z.at);hasar.f+='+'+z.f;t+=z.t;not.push(o.ok==='Fire Arrow'?'Ateş hasarı dahil':'Patlama hasarı dahil')}
    if(isabet.krit>0){const m=enCok(hasar.f)*(e.x2?2:1);if(m>t*2){t=m;hasar.carp.push(['Kritik, en yüksek zar',0])}else x('Kritik',2)}if(o.cift)x('Çift namlu',2);
    if(o.gizli&&A?.sessiz)x('Gizli atış',2);
    if(o.ucuncu&&y&&kademe(c,'Fighter')>2)x('Üçüncü vuruş',2);
    if(A?.ates&&o.infected)x('Infected’a ateş',2);
    if(o.orta&&A?.yakin&&!gel(w,A.yakin))x('Orta menzil',.5);
    const kick=kademe(c,'Extra Kick')*Math.max(0,toplamMod(c,y?BR:AI));if(kick){t+=kick;hasar.ek=['Extra Kick',kick]}
    hasar.top=t;
    if(A?.ates)not.push('Tutuşma: düşman turunda '+(e.ig||'1d6')+(o.infected?' x2':''))}
  if(o.baski)not.push('Baskı ateşi: hedef uzak saldırılarında dezavantajlı');
  return{tur:'saldiri',baslik:w.ad+(o.ok?', '+o.ok:''),isabet,hasar,not,ap:zirhDel(w)}}

function firlat(c,ad,o={}){
  if(ad==='tw'){if(!c.tw)return{hata:'Şişe ya da tuğla yok'};ad=c.tw;c.tw='';c.twk=0;const isabet=skillAt(c,AI,o);return{tur:'saldiri',baslik:(ad==='Bottle'?'Şişe':'Tuğla')+' fırlattı',isabet,not:[isabet.krit<0||isabet.ok===false?'Iska: düşman seni fark edebilir':'İsabet ederse hedef 1 tur sersemler']}}
  if(!(c.at?.[ad]>0))return{hata:ad+' yok'};const A=ATIL[ad],yer=o.yer||A.yer===2;c.at[ad]--;
  const isabet=yer?null:skillAt(c,AI,o),not=[A.not];let hasar=null;
  if(A.f.length&&(yer||(isabet.krit>=0&&isabet.ok!==false))){const b=basamak(A.f,+(c.atgel?.[ad]?.Burn||0));hasar=zarla(b);hasar.carp=[];let t=hasar.t;
    if(isabet?.krit>0){t=Math.max(t*2,enCok(b));hasar.carp.push(t>hasar.t*2?['Kritik, en yüksek zar',0]:['Kritik',2])}if(A.inf&&o.infected){t*=2;hasar.carp.push(['Infected’a ateş',2])}hasar.top=t}
  return{tur:'saldiri',baslik:ad+(yer?' yerleştirdi':' fırlattı'),isabet,hasar,not:yer?[A.yer===2?A.not:'Düşman yaklaşınca patlar']:not}}

// ---- can ----
const iyiles=(c,n)=>{const e=c.hp;c.hp=Math.min(maxHP(c),c.hp+n);return c.hp-e};
function ilkYardim(c,o={}){if(!(c.fa>0))return{hata:'First Aid Kit yok'};c.fa--;const z=skillAt(c,ME,o),taban=[10,20,35,50][kademe(c,'Medic')];
  const h=z.krit<0?0:(taban+Math.max(0,z.top))*(z.krit>0?2:1),g=iyiles(c,h),iyi=(c.yara||[]).filter(y=>yaraBul(y)?.[2].tedavi==='kit');
  const not=[z.krit<0?'Kit işe yaramadı':`${taban} + ${z.top}${z.krit>0?' x2':''} = ${h}, ${g} HP kazandı`];
  if(z.krit>=0&&iyi.length){c.yara=c.yara.filter(y=>!iyi.includes(y));not.push('İyileşti: '+iyi.join(', '))}
  return{tur:'can',baslik:'First Aid Kit',isabet:z,not}}
// o: tur ('yakin' | 'uzak' | 'infected' | 'diger')
function hasarAl(c,n,o={}){
  const not=[];let t=n;if(c.grounded){t*=2;not.push('Grounded x2')}
  if(o.tur!=='diger')for(const[ad,d]of[['Body Armor',8],['Combat Helmet',4]])if(giyili(c,ad)&&!o.delik){const v=ZAR(d);t-=v;not.push(`${ad} −${v}`)}
  t=Math.max(0,t);let yara=null;
  if(t>=15&&YARA[o.tur]){const z=ZAR(8),y=YARA[o.tur][z-1];const kor=y[2].zirh&&giyili(c,y[2].zirh);yara={z,ad:y[0],ac:y[1],kor:!!kor};
    if(kor)not.push(`Yara ${z}: ${y[0]}, ${y[2].zirh} korudu`);
    else{not.push(`Yara ${z}: ${y[0]}. ${y[1]}`);if(y[2].hasar){const v=ZAR(y[2].hasar);t+=v;not.push('Ek hasar +'+v)}if(!y[2].an)c.yara=[...new Set([...(c.yara||[]),y[0]])]}}
  const once=c.hp;c.hp=Math.max(0,c.hp-t);
  if(c.hp===0&&once>0&&kademe(c,'Last Chance')&&!c.dov?.lc){c.hp=1;(c.dov||={}).lc=1;not.push('Last Chance: 1 HP ile ayakta kaldı')}
  else if(c.hp===0)not.push(once>0?'0 HP. İyileşmezse sonraki hasar öldürür'+(o.tur==='infected'?', GM ısırık zarı atar':''):'0 HP iken hasar aldı: ölür');
  return{tur:'can',baslik:`${t} hasar aldı`,not,alinan:t,yara}}
const tedaviOlur=(c,ad)=>{const t=yaraBul(ad)?.[2].tedavi;return t==='medicine'?c.med>0:t==='kit'?c.fa>0:typeof t==='number'?temelMod(c,ME)>=t:true};

// ---- üretim ----
const sayac=m=>m==='Arrow'?'mermi':m==='Shiv'?'siv':'mal';
const adet=(c,m)=>m==='Shiv'?c.siv||0:c[sayac(m)]?.[m]||0;
const uretilir=(c,n)=>CR[n].every(m=>adet(c,m)>=CR[n].filter(x=>x===m).length)&&!(ATIL[n]&&(c.at?.[n]||0)>=3);
function uret(c,n){if(!uretilir(c,n))return{hata:ATIL[n]&&(c.at?.[n]||0)>=3?'En fazla 3 '+n+' taşıyabilirsin':'Malzeme yetmiyor'};
  for(const m of CR[n]){const k=sayac(m);c[k][m]--}
  if(n==='First Aid Kit')c.fa++;else if(n==='Shiv')c.siv=(c.siv||0)+1;else if(n==='Arrow')c.mermi.Arrow=(c.mermi.Arrow||0)+1;else(c.at||={})[n]=(c.at[n]||0)+1;return{ok:1}}
function sivKullan(c){if(!c.siv)return{hata:'Shiv yok'};c.sivk=(c.sivk||0)+1;const k=kademe(c,'Shanks')?2:1;if(c.sivk>=k){c.siv--;c.sivk=0;return{kir:1}}return{kir:0}}

// ---- karakter kaydı ----
const yeniId=p=>p+Date.now().toString(36)+rasgele(1e6).toString(36);
function silahEkle(c,ad,dolu){const id=yeniId('s');c.silah[id]={ad,sira:Date.now()+Object.keys(c.silah).length};if(!yakinMi(ad))c.silah[id].sarjor=dolu?kapasite(c.silah[id]):0;return id}
function bosKarakter(o={}){return{v:2,id:yeniId('c'),sahip:'',ad:'',base:Array(8).fill(0),up:{},hp:25,pill:0,parts:0,fa:0,med:0,mal:{},mermi:{},at:{},siv:0,silah:{},ekip:{},giy:{},yara:[],gun:{},dov:{},canta:'',jurnal:{},...o}}
// Eski sitenin kaydını yeni biçime çevirir; yeni kayıtta yalnızca eksik alanları tamamlar
function duzelt(x){
  if(!x||typeof x!=='object'||!/^\w+$/.test(x.id||'')||!Array.isArray(x.base))return null;
  if(x.v===2){const c={...bosKarakter({id:x.id}),...kopya(x)};for(const[k,w]of Object.entries(c.silah))if(!W[w?.ad])delete c.silah[k];return c}
  const am=x.am||{},say=o=>Object.fromEntries(o.filter(m=>+am[m]>0).map(m=>[m,+am[m]]));
  const c=bosKarakter({id:x.id,ad:String(x.name||'İsimsiz'),base:x.base.map(Number),up:kopya(x.up||{}),hp:+x.hp||0,pill:+x.pills||0,parts:+x.parts||0,fa:+x.fa||0,mal:say(MAT.slice(0,6)),mermi:say(AMMO),at:say([...Object.keys(ATIL),...Object.keys(OK)]),siv:+am.Shiv||0,tw:x.tw||'',tok:x.tok||'',elgel:kopya(x.wu?.['El (yumruk)']||{})});
  (x.w||[]).filter(n=>W[n]&&n!=='El (yumruk)').forEach((ad,i)=>{const w={ad,sira:i};if(x.wu?.[ad])w.gel=kopya(x.wu[ad]);if(yakinMi(ad)){if(x.du?.[ad])w.kul=+x.du[ad]}else{const m=W[ad][1],n=Math.min(kapasite(w),c.mermi[m]||0);w.sarjor=n;if(n)c.mermi[m]-=n}c.silah['s'+i]=w});
  let bag=String(x.bag||'');for(const e of Object.keys(EKIP)){const re=new RegExp('(^|[,\\n])\\s*'+e+'\\s*(?=$|[,\\n])','i');if(re.test(bag)){c.ekip[e]=1;bag=bag.replace(re,'$1')}}
  c.canta=bag.replace(/^[\s,]+|[\s,]+$/g,'');return c}
function karakterYap({ad,bio,tier,silah=[],grounded}){
  const base=Array(8).fill(0);for(const[k,o]of Object.entries(BIO))o[bio[k]].slice(1).forEach(s=>base[s]++);
  const T=BASLA[tier],c=bosKarakter({ad,base,pill:grounded?0:T.pill,grounded:grounded?1:0});
  if(!grounded){T.ekip.forEach(e=>c.ekip[e]=1);silah.forEach(n=>silahEkle(c,n,1))}return c}
const BASLA=[
{ad:'Novice',ac:'Yeni oyuncular ve ilk macera',pill:100,ekip:['Flashlight'],silah:[['2x4'],['Pistol']]},
{ad:'Capable',ac:'Daha zorlu başlangıç, tek oturumluk oyun',pill:250,ekip:['Gas Mask','Flashlight'],silah:[Object.keys(YAKIN).filter(n=>YAKIN[n].tur==='Blunt'&&YAKIN[n].dur),['Hunting Rifle'],['Pistol','Revolver']]},
{ad:'Veteran',ac:'Deneyimli oyuncular',pill:400,ekip:['Gas Mask','Flashlight'],silah:[Object.keys(YAKIN).filter(n=>YAKIN[n].tur==='Slashing'),Object.keys(ATES).filter(n=>ATES[n].s==='long'),Object.keys(ATES).filter(n=>ATES[n].s==='short')]}];

// ---- ganimet ----
function ganimet(tablo){const T=GANIMET[tablo].t,z=ZAR(T.length),[ad,alt]=T[z-1],y=alt.length>1?ZAR(alt.length):1,[tur,n,m]=alt[y-1];return{z,ad,tur,n,m:typeof m==='string'?zarla(m).t:m}}
// Crow etkileri dahil karaktere ekler, eklenen miktarı döndürür
function ganimetVer(c,g){let m=g.m;const crow=c.grounded?0:kademe(c,'Crow');
  if(crow>0&&(g.tur==='pill'||g.tur==='parts'))m*=2;if(crow>2&&!['silah','ekip'].includes(g.tur))m++;
  if(['pill','parts','fa','med','siv'].includes(g.tur))c[g.tur]=(c[g.tur]||0)+m;
  else if(g.tur==='silah')silahEkle(c,g.n,0);
  else{const k=(c[g.tur]||={}),e=k[g.n]||0;k[g.n]=g.tur==='at'&&ATIL[g.n]?Math.min(3,e+m):e+m;m=k[g.n]-e}
  return m}
