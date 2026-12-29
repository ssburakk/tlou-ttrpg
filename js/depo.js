// Kayıt katmanı: yerel tarayıcı ya da Firebase ortak masası.
// Ortak masada yalnızca değişen alanlar yazılır; iki kişi aynı karakteri değiştirince biri diğerini ezmez.
const D={mod:'baglaniyor',uid:'',gm:false,ad:'',hata:'',kar:{},log:[],masa:null,sir:null};
const bosMasa=()=>({sayfa:[{id:'p1',ad:'Sayfa 1',img:'',acik:1}],canli:'p1',tok:{},pop:null,savas:null});
const bosSir=()=>({...bosMasa(),dusman:[]});
let db=null,asil={},degisti=()=>{},bildir=()=>{},kapat=[];
const gorseller={};
const yetkili=c=>!!c&&(D.gm||D.mod!=='ortak'||c.sahip===D.uid);
const yerelYaz=()=>{try{localStorage.setItem(LS,JSON.stringify({kar:D.kar,log:D.log.slice(0,40),sir:D.sir}));return true}catch{bildir('Tarayıcı hafızası dolu. Büyük bir görseli sil ya da yedek al.');return false}};
const hataYaz=e=>{console.error(e);bildir(e?.code==='permission-denied'?'Bunu değiştirme iznin yok':'Kaydedilemedi. Bağlantını kontrol et.')};

// İki kayıt arasındaki farkı [yol, değer] listesi olarak verir; undefined = silinmiş
function fark(a,b,yol=[],r=[]){
  const duz=x=>x&&typeof x==='object'&&!Array.isArray(x);
  for(const k of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[k],y=b[k];
    if(duz(x)&&duz(y))fark(x,y,[...yol,k],r);else if(JSON.stringify(x)!==JSON.stringify(y))r.push([[...yol,k],y])}
  return r}
function kaydet(c){
  const yeni=!asil[c.id],once=asil[c.id],temiz=kopya(c);D.kar[c.id]=temiz;asil[c.id]=kopya(temiz);
  if(D.mod!=='ortak'){yerelYaz();return degisti()}
  const ref=db.doc('karakter/'+c.id),F=firebase.firestore;
  if(yeni)ref.set(temiz).catch(hataYaz);
  else{const f=fark(once,temiz);if(f.length)ref.update(...f.flatMap(([y,v])=>[new F.FieldPath(...y),v===undefined?F.FieldValue.delete():v])).catch(hataYaz)}
  degisti()}
// Herkese verilen ödül: sayıya ekler, o sırada harcanan miktarı ezmez
function artir(c,alan,n){if(D.mod!=='ortak'){const k=kopya(c);k[alan]=(k[alan]||0)+n;return kaydet(k)}
  db.doc('karakter/'+c.id).update(alan,firebase.firestore.FieldValue.increment(n)).catch(hataYaz)}
function silKar(id){delete D.kar[id];delete asil[id];if(D.mod==='ortak')db.doc('karakter/'+id).delete().catch(hataYaz);else yerelYaz();degisti()}
function logla(e){const k=kopya({t:Math.max(Date.now(),(D.log[0]?.t||0)+1),uid:D.uid,...e});if(D.mod==='ortak')db.collection('gunluk').doc(k.t+'-'+rasgele(1e6)).set(k).catch(hataYaz);
  D.log=[k,...D.log.filter(x=>x.t!==k.t)].slice(0,40);if(D.mod!=='ortak')yerelYaz();return k}
function logTemizle(){D.log=[];if(D.mod!=='ortak'){yerelYaz();return degisti()}
  db.collection('gunluk').limit(400).get().then(s=>{const b=db.batch();s.docs.forEach(d=>b.delete(d.ref));return b.commit()}).catch(hataYaz);degisti()}

// GM'in bütün masası gm/ana içinde, oyuncunun görebildiği kısmı masa/ana içinde durur
const disari=s=>({sayfa:s.sayfa.filter(p=>p.acik||p.id===s.canli),canli:s.canli,tok:s.tok,pop:s.pop,savas:s.savas});
function sirKaydet(){if(!D.gm)return;D.masa=disari(D.sir);
  if(D.mod==='ortak'){const b=db.batch();b.set(db.doc('gm/ana'),kopya(D.sir));b.set(db.doc('masa/ana'),kopya(D.masa));b.commit().catch(hataYaz)}else yerelYaz();degisti()}

async function kucult(f,max=1400,q=.82){const m=await createImageBitmap(f),k=Math.min(1,max/Math.max(m.width,m.height)),cv=document.createElement('canvas');cv.width=Math.round(m.width*k);cv.height=Math.round(m.height*k);
  const g=cv.getContext('2d');g.fillStyle='#1b241f';g.fillRect(0,0,cv.width,cv.height);g.drawImage(m,0,0,cv.width,cv.height);const d=cv.toDataURL('image/jpeg',q);return d.length>900000&&max>300?kucult(f,Math.round(max*.75),q):d}
async function gorselYukle(f,max){if(!/^image\//.test(f.type))throw Error('Bu dosya bir görsel değil');const d=await kucult(f,D.mod==='ortak'?max:Math.min(max,900));if(D.mod!=='ortak')return d;
  const id='i'+crypto.randomUUID().replace(/-/g,'');gorseller[id]=d;await db.doc('img/'+id).set({d,uid:D.uid});return id}
function gorsel(i){if(!i)return'';if(/^data:image\/(png|jpe?g|webp|gif);base64,[\w+/=]+$/.test(i))return i;if(!db||!/^\w+$/.test(i))return'';
  if(gorseller[i]===undefined){gorseller[i]='';db.doc('img/'+i).get().then(s=>{const d=s.exists?s.data().d:'';if(/^data:image\//.test(d)){gorseller[i]=d;degisti()}}).catch(()=>{delete gorseller[i]})}return gorseller[i]}

function yerelBasla(neden){D.mod='yerel';D.gm=true;D.uid='';D.hata=neden||'';let s={};try{s=JSON.parse(localStorage.getItem(LS))||{}}catch{}
  D.kar={};for(const x of Object.values(s.kar||{})){const c=duzelt(x);if(c)D.kar[c.id]=c}asil=kopya(D.kar);D.log=s.log||[];D.sir={...bosSir(),...s.sir};D.masa=disari(D.sir);degisti()}
const yukle=u=>new Promise((ok,no)=>{const x=document.createElement('script');x.src=u;x.onload=ok;x.onerror=()=>no(Error('Firebase yüklenemedi'));document.head.append(x)});
async function basla(){
  if(TEST||!FB.apiKey)return yerelBasla();
  try{const v='https://www.gstatic.com/firebasejs/13.5.0/firebase-';await yukle(v+'app-compat.js');await Promise.all([yukle(v+'auth-compat.js'),yukle(v+'firestore-compat.js')]);
    firebase.initializeApp(FB);db=firebase.firestore();
    firebase.auth().onAuthStateChanged(u=>{if(u)dinle(u);else firebase.auth().signInAnonymously().catch(e=>{db=null;yerelBasla(e.code==='auth/operation-not-allowed'||e.code==='auth/configuration-not-found'||e.code==='auth/admin-restricted-operation'?'Ortak masa için Firebase’de Anonymous girişi açılmalı (KURULUM.md).':'Ortak masaya girilemedi. İnternetini kontrol edip sayfayı yenile.')})})
  }catch(e){console.error(e);db=null;yerelBasla('Ortak masaya bağlanılamadı. İnternetini kontrol edip sayfayı yenile.')}}
async function dinle(u){
  kapat.forEach(f=>f());kapat=[];D.uid=u.uid;D.ad=u.isAnonymous?'':u.email||'';
  let gm=false;if(!u.isAnonymous)try{gm=(await db.doc('yetki/'+u.uid).get()).exists}catch{}
  D.gm=gm;D.mod='ortak';D.hata='';
  const izle=(q,f)=>kapat.push(q.onSnapshot(f,e=>{console.error(e);D.hata=e.code==='permission-denied'?'Veritabanı izin vermedi. firestore.rules yayınlanmamış olabilir (KURULUM.md).':'Bağlantı koptu. Sayfayı yenile.';degisti()}));
  izle(db.collection('karakter'),s=>{const y={};s.docs.forEach(d=>{const c=duzelt(d.data());if(c&&c.id===d.id){y[c.id]=c}});D.kar=y;asil=kopya(y);degisti()});
  izle(db.collection('gunluk').orderBy('t','desc').limit(40),s=>{D.log=s.docs.map(d=>d.data());degisti()});
  if(gm)izle(db.doc('gm/ana'),s=>{D.sir={...bosSir(),...(s.exists?s.data():{})};D.masa=disari(D.sir);degisti()});
  else{D.sir=null;izle(db.doc('masa/ana'),s=>{D.masa={...bosMasa(),...(s.exists?s.data():{})};degisti()})}
  degisti()}
const gmGiris=()=>firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).catch(e=>bildir(e.code==='auth/operation-not-allowed'?'Firebase’de Google girişi açılmalı (KURULUM.md)':e.code==='auth/unauthorized-domain'?'Bu site adresi Firebase’de izinli değil (KURULUM.md)':'Giriş tamamlanmadı'));
const gmCikis=()=>firebase.auth().signOut();
// Eski sitenin kayıtlarını kopyalar. Eski kayıtlar silinmez.
async function eskiyiAl(){const s=await db.collection('chars').get();let n=0;for(const d of s.docs){const c=duzelt(d.data());if(c&&!D.kar[c.id]){kaydet(c);n++}}
  const g=await db.doc('gm/pages').get();if(g.exists&&!D.sir.sayfa.some(p=>p.img)){const x=g.data();if(x.pages?.length){D.sir.sayfa=x.pages.map(p=>({id:String(p.id),ad:p.name||'Sayfa',img:p.img||'',acik:p.open?1:0}));D.sir.canli=x.live||D.sir.sayfa[0].id;D.sir.tok=x.tok||{};sirKaydet()}}return n}
