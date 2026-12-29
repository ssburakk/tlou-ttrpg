// Kitaptaki kural verileri: skill, bio, upgrade, silah, craft
const SK=['Brutality','Aiming','Elusive','Instinct','Scavenging','Survival','Maintenance','Medicine'];
const [BR,AI,EL,IN,SC,SU,MA,ME]=[0,1,2,3,4,5,6,7];
const BIO={'Salgında yaşın':[['Doğmamış',SU],['Çocuk',EL],['Ergen',SC],['Genç yetişkin',IN],['Yetişkin',BR]],
'Atletik / Çevik':[['Atletik',BR],['Çevik',EL]],'Avcı / Toplayıcı':[['Avcı',AI],['Toplayıcı',SC]],'Becerikli / Akademik':[['Becerikli',MA],['Akademik',ME]],'Hayatta kalıcı / İçgüdüsel':[['Hayatta kalıcı',SU],['İçgüdüsel',IN]],
'Özellik':[['Hopeful',ME],['Helpful',MA],['Cautious',IN],['Ruthless',BR],['Focused',AI],['Thorough',SC],['Resilient',SU]],
'Motivasyon':[['Hayatta kalmak',IN],['Bir topluluğa ait olmak',MA],['Cenneti bulmak',SU],['Tehlikeden kaçınmak',EL],['Tedaviyi bulmak',ME],['Her şeye hazır olmak',SC],['Sevdiklerini korumak',AI],['Düşmanlarını öldürmek',BR]],
'Sınıf':[['Citizen',MA,SC],['Smuggler',IN,EL],['Firefly',AI,ME],['Survivor',SU,SC],['Soldier',AI,BR],['Renegade',BR,IN]]};
const TIER={'Novice (100 pill)':[100,['2x4','Pistol']],'Capable (250 pill)':[250,['Baseball Bat','Hunting Rifle','Revolver']],'Veteran (400 pill)':[400,['Machete','Pump Shotgun','Pistol']],'Grounded (0, ekipmansız)':[0,[]]};
// [ad, grup, pill maliyetleri, açıklama]
const UP=[];const u=(g,n,c,d)=>UP.push({g,n,c,d});
[['Aggression',40,50,60],['Steady',40,50,60],['Awareness',30,40,50],['Agile',50,60,70],['Scavenger',30,40,50],['Survivalist',20,30,40],['Engineer',20,30,40],['Healer',20,30,40]].forEach((a,i)=>{const s=[BR,AI,IN,EL,SC,SU,MA,ME][i];u('Skill bonusu',a[0],a.slice(1),SK[s]+' +1 (kademe başı)');UP.at(-1).mod=s});
[['Hard Road',80,BR],['Accuracy',80,AI],['Perception',70,IN],['Endurance',90,EL],['Looter',70,SC],['Ranger',60,SU],['Repair',60,MA],['Doctor',60,ME]].forEach(a=>{u('Skill zarı',a[0],[a[1]],SK[a[2]]+' zarı D12');UP.at(-1).die=a[2]});
const S='Hayatta kalma',C='Dövüş';
u(S,'Crow',[30,50,70],'Arama: pill ve parts x2 / ek eşya / o yığından fazla miktar');u(S,'Night Vision',[70],'Karanlıkta Instinct avantajlı');u(S,'Medic',[25,50,75],'First Aid: 20 / 35 / 50 HP + Medicine');u(S,'Shanks',[40],'Shiv 2 kez kullanılır');u(S,'Endure and Survive',[20,40,60],'Günde 1 kez kitsiz iyileş: D6 / D12 / D20');u(S,'Life',[60,80,100],'Maks HP 50 / 75 / 100');u(S,'Workbench',[50,80,110],'Tool Level 2 / 3 / 4');u(S,'Resilience',[30,60,90],'Günde 1 / 2 / 3 yeniden atış');
u(C,'Bloody Knuckles',[30,50,70],'Yumruk: D8 / D10 / D12');u(C,'Durable',[25,40,55],'Yakın silah dayanıklılığı +1 (kademe başı)');u(C,'Fighter',[25,50,75],'2. vuruş / 3. vuruş / 3. vuruş çift hasar');u(C,'Momentum',[90],'Öldürünce ek saldırı');u(C,'Cold Blooded',[30,60,90],'Gizlilik atışlarına +1 / +2 / +3');u(C,'Adrenaline Rush',[20,40,60],'HP 10 ve altındayken skill atışına +D4 / D6 / D8');u(C,'Fury',[70],'Dövüş başı 1 Brutality avantajı');u(C,'Precision',[70],'Dövüş başı 1 Aiming avantajı');u(C,'Cover Fire',[60],'Siper alırken dezavantajlı bedava atış');u(C,'Suppressing Fire',[50],'Düşmanı baskıla, mermi x2');u(C,'Extra Kick',[50,80],'Hasara modifier / modifier x2 ekle');u(C,'Last Chance',[90],'Dövüşte ilk 0 HP yerine 1 HP');
const W={Pistol:['1d8+1d6','9mm'],Revolver:['1d12+1d8','.357'],Magnum:['1d20+1d6','.44'],Shorty:['1d10+1d8+1d6','Shell'],'Hunting Pistol':['1d20','.308'],'Hunting Rifle':['1d20+1d10','.308'],'Pump Shotgun':['1d12+1d10+1d8','Shell'],Bow:['1d20','Arrow'],'Double Barrel':['2d12','Shell'],'Frontier Rifle':['1d20+1d4','45-70'],'Battle Rifle':['1d20+1d8','7.62'],'Assault Rifle':['3d8','5.56'],'Semi-Auto Rifle':['1d12+1d4','5.56'],'Tactical Shotgun':['2d10','Shell'],'Military Sniper':['3d20','7.62'],'Flamethrower':['1d10+1d6+1d4','Fuel'],
'El (yumruk)':['1d6'],'2x4':['1d8+1d4'],'Hammer / Wrench':['1d8'],Crowbar:['1d10+1d4'],Pipe:['1d12+1d4'],'Baseball Bat':['1d10+1d8'],Sledgehammer:['1d20'],'Golf Club':['1d8+1d6'],Switchblade:['1d6+1d4'],Axe:['1d20+1d6'],Machete:['1d20+1d12']};
const AMMO=['9mm','.357','.44','.308','5.56','7.62','45-70','Shell','Arrow','Fuel'],MAT=['Binding','Rags','Alcohol','Blades','Sugar','Explosive','Shiv'];
const CR={'Molotov':['Rags','Alcohol'],'Nail Bomb':['Blades','Explosive'],'Pipe Bomb':['Explosive','Explosive'],'Smoke Bomb':['Sugar','Explosive'],'Trap Mine':['Explosive','Explosive','Explosive'],'Shiv':['Blades','Binding'],'Arrow':['Blades','Binding'],'Fire Arrow':['Arrow','Binding','Rags','Alcohol'],'Explosive Arrow':['Arrow','Binding','Explosive'],'First Aid Kit':['Rags','Alcohol']};

// Silah geliştirmeleri (kitap s.37-58). Kademe: [Tool Level, parts, açıklama, etki]; f=hasar, aim=Aiming bonusu, x2=hasar çarpanı, ig=tutuşma zarı
const T2=(a,b)=>[['Fire Rate 2',a],['Fire Rate 3',b]].map(([d,[t,p]])=>[t,p,d]);
const AP=(t,p,d='Düşman zırhını deler')=>['Armor Piercing',[[t,p,d]]];
const BLADE=['Bıçak tak (Blades)',[[1,1,'Silah dayandığı sürece hasar +1d6',{add:'1d6'}]],'Blades'];
const WU={
Pistol:[['Reload Speed',[[1,15,'Mermi bittiği turda doldurabilir'],[2,25,'Aynı turda doldurup 1 mermi atar']]],['Fire Rate',T2([1,30],[2,40])],['Capacity',[[1,20,'Şarjör 12 mermi'],[3,30,'Şarjör 21 mermi']]]],
Revolver:[['Reload Speed',[[1,20,'Turda 4 mermi doldurur'],[3,30,'Speed loader: turda 6 mermi']]],['Fire Rate',T2([2,30],[3,40])]],
Magnum:[['Reload Speed',[[1,15,'Turda 3 mermi doldurur'],[4,25,'Turda 5 mermi doldurur']]],['Fire Rate',T2([3,30],[4,30])],AP(3,75),['Scope',[[2,30,'Aiming +2',{aim:2}]]]],
Shorty:[['Capacity',[[2,20,'Kapasite 4'],[4,30,'Kapasite 6']]],['Reload Speed',[[3,35,'Hızlı doldurur, aynı turda 1 atış']]],['Fire Rate',T2([1,30],[4,50])],['Spread',[[2,15,'Kabza: Aiming +1',{aim:1}]]],['Recoil',[[2,35,'Orta menzilde hasar cezası yok']]]],
'Hunting Pistol':[['Power',[[3,30,'Hasar 1d20+1d10',{f:'1d20+1d10'}],[3,40,'Hasar 1d20+1d12',{f:'1d20+1d12'}],[4,50,'Hasar 2d20',{f:'2d20'}]]],['Reload Speed',[[2,20,'Turlar arasında doldurur']]],AP(2,25),['Scope',[[3,25,'4x dürbün: Aiming +1',{aim:1}]]]],
'Hunting Rifle':[['Power',[[1,15,'Hasar 1d20+1d12',{f:'1d20+1d12'}],[3,25,'Hasar 2d20',{f:'2d20'}]]],['Reload Speed',[[2,20,'Turlar arasında doldurur']]],['Clip Capacity',[[2,30,'Klips 3 mermi'],[3,30,'Klips 7 mermi']]],AP(2,25),['Scope',[[3,35,'Dürbün: Aiming +2',{aim:2}]]]],
'Pump Shotgun':[['Capacity',[[1,20,'Kapasite 6'],[3,30,'Kapasite 8']]],['Reload Speed',[[3,35,'Turda 3 fişek doldurur']]],['Fire Rate',[[4,30,'Fire Rate 2']]],['Spread',[[2,15,'Choke: Aiming +1',{aim:1}],[3,40,'Geliştirilmiş dipçik: Aiming +2',{aim:2}]]],['Range',[[2,35,'Orta menzilde hasar cezası yok']]],['Power',[[4,50,'Hasar 1d20+1d12+1d8',{f:'1d20+1d12+1d8'}]]]],
Bow:[['Quick Draw',[[2,30,'Sıradaki oku aynı turda hazırlar']]],['Draw Speed',[[3,25,'Fire Rate 2']]],['Power',[[4,50,'Ok hasarı x2 (ateş/patlayıcı ok hariç)',{x2:1}]]],['Rangefinder',[[3,35,'Aiming +2',{aim:2}]]],['Arrow Expert',[[1,20,'Öldürücü atıştan sonra ok geri alınır'],[2,40,'Aiming 10+ atılan tüm oklar geri alınır']]]],
'Double Barrel':[['Stability',[[3,30,'Ağır dipçik: Aiming +2',{aim:2}]]],['Reload Speed',[[2,25,'İki fişeği tek turda doldurur']]],['Fire Rate',[[3,35,'Fire Rate 2']]],['Double Trigger',[[3,25,'İki namlu birden: hasar x2']]],['Power',[[4,20,'Hasar 3d12',{f:'3d12'}]]]],
'Frontier Rifle':[['Capacity',[[2,25,'Kapasite 10']]],['Fire Rate',T2([3,20],[4,35])],['Speed Reload',[[2,40,'Turda 4 mermi doldurur']]]],
'Battle Rifle':[['Scope',[[3,35,'Dürbün: Aiming +2',{aim:2}]]]],
'Assault Rifle':[['Stopping Power',[[3,35,'Seri hasarı 3d10',{f:'3d10'}],[4,40,'Seri hasarı 3d12',{f:'3d12'}]]],['Reload Speed',[[1,30,'Mermi bittiği turda doldurur']]],['Fire Rate',T2([2,30],[3,40])],AP(3,25,'Zırhı otomatik deler'),['Laser Sight',[[2,25,'Aiming +1',{sight:1}]]],['Holographic Sight',[[3,35,'Aiming +2',{sight:2}]]],['ACOG Sight',[[4,45,'Aiming +3',{sight:3}]]],['Capacity',[[3,30,'Kapasite 18']]]],
'Semi-Auto Rifle':[['Stopping Power',[[3,80,'Hasar 1d12+3d4',{f:'1d12+3d4'}]]],['Fire Rate',[[2,25,'Fire Rate 3'],[3,50,'Fire Rate 5']]],['4X Scope',[[3,80,'Aiming +2',{aim:2}]]],['Capacity',[[2,40,'Şarjör 12 mermi'],[3,60,'Şarjör 20 mermi']]]],
'Tactical Shotgun':[['Capacity',[[2,25,'Kapasite 4'],[3,30,'Kapasite 6']]],['Sight',[[3,35,'Askeri nişangah: Aiming +1',{aim:1}]]],['Power',[[4,40,'Hasar 3d10',{f:'3d10'}]]]],
Flamethrower:[['Capacity',[[1,20,'Yakıt kapasitesi 5'],[4,30,'Yakıt kapasitesi 7']]],['Fire Rate',[[4,40,'Fire Rate 2']]],['Power',[[2,20,'Tutuşma hasarı 1d8',{ig:'1d8'}],[3,35,'Tutuşma hasarı 1d10',{ig:'1d10'}],[4,50,'Tutuşma hasarı 1d12',{ig:'1d12'}]]]],
'El (yumruk)':[['Brass Knuckles',[[1,15,'Yumruk hasarı +1d4',{add:'1d4'}]]]],
Pipe:[BLADE],'Baseball Bat':[BLADE]};

// Silahların temel değerleri. Diziler geliştirme kademesine göre ilerler (0 = geliştirmesiz).
// s: short/long, fr: turda atış, kap: şarjör, dol: bir doldurmada giren mermi ('tam' = hepsi), ap: zırh delme, cr: Parts ile üretim
const ATES={
Pistol:{s:'short',fr:[1,2,3],kap:[7,12,21],dol:['tam'],ap:'3 isabet',cr:150},
Revolver:{s:'short',fr:[1,2,3],kap:[6],dol:[2,4,6],ap:'2 isabet',cr:180},
Magnum:{s:'short',fr:[1,2,3],kap:[5],dol:[2,3,5],ap:'1 isabet',cr:250},
Shorty:{s:'short',fr:[1,2,3],kap:[2,4,6],dol:['tam'],ap:'1 isabet',cr:375,yakin:'Recoil'},
'Hunting Pistol':{s:'short',fr:[1],kap:[1],dol:[1],ap:'1 isabet',cr:340},
'Hunting Rifle':{s:'long',fr:[1],kap:[1,3,7],dol:['tam'],ap:'1 isabet',cr:240},
'Pump Shotgun':{s:'long',fr:[1,2],kap:[4,6,8],dol:[1,3],ap:'1 isabet',cr:400,yakin:'Range'},
Bow:{s:'long',fr:[1,2],kap:[1],dol:[1],ap:'4 ok',cr:195,sessiz:1},
'Double Barrel':{s:'long',fr:[1,2],kap:[2],dol:[1,2],ap:'1 isabet',cr:280},
'Frontier Rifle':{s:'long',fr:[1,2,3],kap:[4,10],dol:[1,4],ap:'2 isabet',cr:220},
'Battle Rifle':{s:'long',fr:[2],kap:[2],dol:['tam'],ap:'Otomatik',cr:440},
'Assault Rifle':{s:'long',fr:[1,2,3],kap:[12,18],dol:['tam'],ap:'1 seri',cr:350,harca:3},
'Semi-Auto Rifle':{s:'long',fr:[2,3,5],kap:[8,12,20],dol:['tam'],ap:'2 isabet',cr:300},
'Tactical Shotgun':{s:'long',fr:[2],kap:[2,4,6],dol:[2],ap:'1 isabet',cr:270},
'Military Sniper':{s:'long',fr:[1],kap:[1],dol:['tam'],ap:'Otomatik',cr:520},
Flamethrower:{s:'long',fr:[1,2],kap:[3,5,7],dol:['tam'],ap:'Otomatik',cr:360,ates:1}};
// dur: dayanıklılık (yoksa sınırsız), tur: hasar türü
const YAKIN={
'El (yumruk)':{tur:'Blunt',ap:'Yok'},'2x4':{dur:3,tur:'Blunt',ap:'Yok',cr:50},'Hammer / Wrench':{dur:10,tur:'Blunt',ap:'4 vuruş',cr:75},
Crowbar:{dur:7,tur:'Blunt',ap:'3 vuruş',cr:100},Pipe:{dur:9,tur:'Blunt',ap:'2 vuruş',cr:130},'Baseball Bat':{dur:6,tur:'Blunt',ap:'2 vuruş',cr:150},
Sledgehammer:{dur:4,tur:'Blunt',ap:'1 vuruş',cr:180},'Golf Club':{dur:6,tur:'Blunt',ap:'3 vuruş',cr:100},Switchblade:{tur:'Slashing',ap:'Yalnızca gizli',cr:450},
Axe:{dur:5,tur:'Slashing',ap:'1 vuruş',cr:200},Machete:{dur:4,tur:'Slashing',ap:'1 vuruş',cr:250}};
// Atılabilirler
const ATIL={Molotov:{f:['5d6','6d6','8d6'],inf:1,not:'Ateş hasarı'},'Nail Bomb':{f:['5d8'],not:'Yerleştirirsen Aiming gerekmez',yer:1},'Pipe Bomb':{f:['4d10'],not:'Patlama alanını GM belirler'},'Smoke Bomb':{f:[],not:'Alandakiler 1 tur sersemler'},'Trap Mine':{f:['1d20+1d12+1d10+1d8+1d6+1d4'],not:'Yalnızca fark edilmeden yerleştirilir',yer:2}};
WU.Molotov=[['Spread',[[1,30,'Yan yana duran birden çok düşmana hasar verir']]],['Burn',[[2,35,'Hasar 6d6'],[4,50,'Hasar 8d6']]]];
const OK={'Fire Arrow':'2d6','Explosive Arrow':'2d8'};
// Ekipman: [Parts, açıklama, giyilebilir mi]
const EKIP={'Gas Mask':[100,'Sporlardan korur. Maskesiz 3 turdan fazla kalan enfekte olur.'],Flashlight:[50,'Karanlıkta dezavantajı kaldırır.'],'Body Armor':[250,'Alınan hasar −1d8, Elusive −3.',1],'Combat Helmet':[150,'Alınan hasar −1d4, Instinct −2.',1],'Infection Scanner':[200,'Enfekte: turuncu. Temiz: yeşil.'],Guitar:[300,'Dinlenirken çalınca ilham puanı verir (bir zara +3).'],'Short Gun Holster':[75,'İkinci short gun taşırsın.'],'Long Gun Holster':[75,'İkinci long gun taşırsın.']};
// Yaralar: insan düşmandan tek saldırıda 15+ hasar alınca D8. tedavi: medicine | kit | n (Medicine skill değeri)
const YARA={
yakin:[['Smashed Hand','Silahını düşürürsün',{an:1}],['Fractured Wrist','Brutality ve Aiming −3',{mod:{0:-3,1:-3},tedavi:2}],['Broken Arm','İki elli silah kullanamazsın',{tekel:1,tedavi:3}],['Cracked Ribs','Tüm zarlarda dezavantaj',{dez:1,tedavi:3,zirh:'Body Armor'}],['Shattered Knee','Elusive −3',{mod:{2:-3},tedavi:2}],['Concussion','1 tur sersemlersin',{an:1,zirh:'Combat Helmet'}],['Cracked Jaw','Ek 1d6 hasar',{an:1,hasar:6,zirh:'Combat Helmet'}],['Gash','Enfekte yara: tüm zarlar −1',{hepsi:-1,tedavi:'medicine'}]],
uzak:[['Penetrating Wound','Mermi DC 12 Medicine ile çıkarılmalı, yoksa enfekte olur',{tedavi:'medicine',zirh:'Body Armor'}],['Grazed','Ek 1d6 hasar',{an:1,hasar:6}],['Weapon Shot','Elindeki silah kırılır',{an:1}],['Exit Wound','Enfekte yara: tüm zarlar −1',{hepsi:-1,tedavi:'medicine',zirh:'Body Armor'}],['Headshot','Dövüş bitene kadar baygınsın',{dovus:1,zirh:'Combat Helmet'}],['Artery Hit','Hareket edemezsin',{tedavi:'kit'}],['Bleeding Out','Her turunda 1d6 hasar',{tedavi:'kit',kanama:1}],['Ricochet','Tüm zarlar −1',{hepsi:-1,tedavi:1}]]};
