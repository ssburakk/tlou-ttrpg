// Karakter kâğıdı: kitaptaki sayfa düzeninde tuval. Bölgeler tıklanınca zar atar.
let kagitAlan=[];
function kagitCiz(c,cv,islem={}){
  kagitAlan=[];const g=cv.getContext('2d'),K='#141414',P='#fff',hit=(x,y,w,h,f)=>f&&kagitAlan.push({x,y,w,h,f});
  const T=(t,x,y,s=18,al='left',col=K,w)=>{g.fillStyle=col;g.textAlign=al;g.font=`800 ${s}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;g.fillText(String(t),x,y,w)};
  const RR=(x,y,w,h,r=16,fill,line=3)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(line){g.lineWidth=line;g.strokeStyle=K;g.stroke()}};
  const O=(x,y,r,t,s=20)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=P;g.fill();g.lineWidth=3;g.strokeStyle=K;g.stroke();if(t!=null)T(t,x,y+s*.34,s,'center')};
  const yol=(d,x,y,s,st)=>{g.save();g.translate(x-s/2,y-s/2);g.scale(s/24,s/24);g.fillStyle=g.strokeStyle=K;g.lineWidth=2.2;st?g.stroke(new Path2D(d)):g.fill(new Path2D(d),'evenodd');g.restore()};
  const I=(n,x,y,s)=>G[n]&&yol(G[n][0],x,y,s,G[n][1]);
  g.fillStyle='#232b26';g.fillRect(0,0,1000,1414);
  T('CHARACTER SHEET',965,64,50,'right',P);T(c.ad,35,64,44,'left',P,480);g.fillStyle=P;g.fillRect(30,90,940,1304);
  RR(42,105,205,680,26,'#dedcd8',0);T('SKILL',78,132,20,'center');T('MOD',148,132,20,'center');T('DICE',210,132,20,'center');
  SK.forEach((s,i)=>{const y=176+i*78,m=toplamMod(c,i);hit(42,y-39,205,78,()=>islem.skill?.(i));O(78,y,27);yol(IC[i],78,y,34,1);T(s.toUpperCase(),78,y+42,15,'center');O(148,y,26,(m<0?'−':'+')+Math.abs(m),26);O(212,y,26,'D'+zarTipi(c,i),23)});
  RR(260,105,480,680,26);const w=silahlar(c);
  const yuva=(ad,l,y,n,yak)=>{T(ad,500,y,24,'center');const h=yak?54:44;for(let i=0;i<n;i++){const s=l[i],yy=y+10+i*(h+8);RR(274,yy,452,h,6,'#dedcd8',0);if(!s)continue;hit(274,yy,452,h,()=>islem.silah?.(s.id));T(s.ad+(s.kirik?' (kırık)':''),284,yy+22,23,'left',K,230);T(formul(c,s).toUpperCase()+(yak?'':'   '+(s.sarjor||0)+'/'+kapasite(s)+' '+W[s.ad][1]),716,yy+22,21,'right',K,205);
    if(yak&&dayMax(c,s)!==Infinity){const m=dayMax(c,s),v=kalan(c,s),b=310/m;T('DURABILITY',284,yy+46,15);for(let k=0;k<m;k++)RR(360+k*b,yy+32,b-3,15,2,k<v?K:P,1.5);T(v+'/'+m,716,yy+47,19,'right')}}};
  yuva('LONG GUN',w.filter(x=>ATES[x.ad]?.s==='long'),133,2);yuva('SHORT GUN',w.filter(x=>ATES[x.ad]?.s==='short'),272,2);yuva('MELEE WEAPON',w.filter(x=>yakinMi(x.ad)),411,3,1);
  T('THROWABLES',500,668,22,'center');Object.keys(ATIL).forEach((m,i)=>{const x=305+i*78;hit(x-36,685,72,90,()=>islem.at?.(m));O(x,715,27,(c.at?.[m]||0)+'/3',22);T(m,x,765,16,'center',K,74)});hit(659,685,62,90,()=>islem.at?.('tw'));O(695,715,27,(c.tw?1:0)+'/1',22);T(c.tw||'Bottle / Brick',695,765,16,'center',K,74);
  T('TLOU',855,160,70,'center');T('TTRPG',855,218,60,'center');
  RR(752,240,208,420,18,'#dedcd8',0);[['MAX HEALTH','HP',maxHP(c)],['HEALTH','HP',c.hp],['PARTS','Parts',c.parts],['PILLS','Pills',c.pill],['TOOL LEVEL','Tool',aletSev(c)],['MEDICINE','Aid',c.med||0]].forEach(([k,n,v],i)=>{const x=760+(i%2)*100,y=250+Math.floor(i/2)*136;RR(x,y,92,126,8,P);T(k,x+46,y+24,18,'center',K,84);I(n,x+46,y+50,34);T(v,x+46,y+114,42,'center')});
  RR(752,675,208,110,6,P);T('FIRST AID',766,708,26);I('Aid',930,698,34);T('QUANTITY  '+c.fa,766,742,22);T('AMOUNT  '+[10,20,35,50][kademe(c,'Medic')]+' HP',766,772,22);
  const sar=(t,m)=>{const o=[];String(t).split('\n').forEach(l=>{let s='';l.split(' ').forEach(k=>{if(s&&(s+k).length>m){o.push(s);s=''}s+=k+' '});if(s.trim())o.push(s)});return o};
  const sat=(a,x,y,b,m)=>{for(let i=0;i<m;i++){if(a[i])T(a[i],x,y+i*27-3,20,'left',K,b);g.fillStyle=K;g.fillRect(x,y+i*27,b,1.5)}};
  RR(42,800,400,415,22);const e=[...Object.keys(c.ekip||{}).filter(n=>c.ekip[n]).map(n=>n+(c.ekip[n]>1?' x'+c.ekip[n]:'')+(giyili(c,n)?' (giyili)':'')),...Object.keys(OK).filter(n=>c.at?.[n]).map(n=>n+' x'+c.at[n]),...sar(c.canta||'',24)];
  sat(e,56,840,180,13);sat(e.slice(13),248,840,180,13);T('BACKPACK',242,1205,26,'center');
  const up=Object.entries(c.up||{}).filter(x=>x[1]>0).map(([k,v])=>k+'  '+'●'.repeat(v));w.concat([{ad:'El (yumruk)',gel:c.elgel}]).forEach(s=>Object.entries(s.gel||{}).forEach(([k,v])=>v>0&&up.push(s.ad+': '+k+'  '+'●'.repeat(v))));
  RR(456,800,360,415,22);sat(up,472,840,328,13);T(up.length>13?'UPGRADES (+'+(up.length-13)+')':'UPGRADES',636,1205,26,'center');
  T('CRAFTING',895,826,30,'center');MAT.slice(0,6).forEach((m,i)=>{const y=866+i*63;O(862,y,27,c.mal?.[m]||0,26);I(m,930,y,44)});
  T('AMMO',82,1350,38,'center');[...AMMO,'Shiv'].forEach((m,i)=>{const x=165+i*76;I(m,x,1254,40);O(x,1318,30,m==='Shiv'?c.siv||0:c.mermi?.[m]||0,27);T(m.toUpperCase(),x,1376,19,'center')})}
function kagitTikla(e){const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)*1000/r.width,y=(e.clientY-r.top)*1414/r.height;kagitAlan.find(a=>x>=a.x&&x<=a.x+a.w&&y>=a.y&&y<=a.y+a.h)?.f()}
