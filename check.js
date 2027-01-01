
const S=48,COLS=256,ROWS=224,$=i=>document.getElementById(i);
const cv=$('c'),g=cv.getContext('2d');
const img=new Image();img.src='hero-new.png';const sprintImg=new Image();sprintImg.src='sprint-new.png';const idle=new Image();idle.src='idle-new.png';
// xarita: 0 o't, 1 yo'l, 2 suv, 3 daraxt, 4 uy. r=0 eng pastki qator
const map=Array.from({length:ROWS},(_,r)=>Array.from({length:COLS},(_,c)=>0));
function fill(a,b,c,d,t){for(let r=Math.max(0,c);r<=Math.min(ROWS-1,d);r++)for(let x=Math.max(0,a);x<=Math.min(COLS-1,b);x++)if(map[r])map[r][x]=t}
fill(4,59,2,30,0);fill(20,44,49,62,0);fill(5,13,33,41,2);
fill(31,32,6,56,1);fill(8,55,15,16,1);fill(10,53,24,25,1);fill(9,56,6,7,1);fill(22,41,9,14,1);
for(const c of[8, 15, 22, 37, 44, 51])fill(c+1,c+2,17,18,1);
for(const c of[11, 19, 41, 49])fill(c+1,c+2,26,26,1);
for(const c of[8, 15, 45, 52])fill(c+1,c+2,8,8,1);
// ichki daraxtlar: bir-biridan kamida 5 katak uzoqda
{let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,put=[],keep=[[26,35],[38,37],[25,42],[39,43],[36,40],[32,14]];
for(let i=0;i<6000;i++){const c=2+(R()*60|0),r=2+(R()*60|0);
if((c>=3&&c<=60&&r<=31)||(c>=20&&c<=44&&r>=48)||(c>=4&&c<=14&&r>=32&&r<=42)||(c>=29&&c<=34))continue;
if(keep.some(([a,b])=>Math.abs(a-c)<3&&Math.abs(b-r)<3)||put.some(([a,b])=>Math.hypot(a-c,b-r)<5.8))continue;
put.push([c,r]);map[r][c]=3}}
fill(0,63,0,0,3);fill(0,63,63,63,3);fill(0,0,0,63,3);fill(63,63,0,63,3);
// shimoliy devor (5), yo'l ustida darvoza
const WR=32;for(let c=1;c<63;c++)map[WR][c]=c==31||c==32?1:5;
// ---------- o'rmon yo'li va shahar ----------
for(let c=1;c<63;c++){map[63][c]=0;map[64][c]=map[72][c]=3;map[80][c]=5}
for(let r=64;r<112;r++)map[r][0]=map[r][63]=3;fill(0,63,111,111,3);
for(const q of[[31,32,56,60],[10,32,60,61],[10,11,60,69],[10,53,68,69],[52,53,68,77],[31,53,76,77],[31,32,76,80],
[28,35,81,104],[4,59,88,90],[4,59,100,102],[22,41,91,99]])fill(...q,1);
for(const[c,r]of[[24,84],[39,84],[4,95],[10,95],[16,95],[47,95],[53,95],[59,95]])map[r][c]=3;
fill(5,26,103,109,1);
for(let c=4;c<=27;c++){map[0][c]=6;if(c!=15&&c!=16)map[5][c]=6}for(let r=1;r<5;r++)map[r][4]=map[r][27]=6;
// ochiq o'rmon: zich, lekin orasidan bemalol o'tiladi
for(let r=1;r<111;r++)for(let c=63;c<127;c++)map[r][c]=0;
for(let r=33;r<80;r++)for(let c=1;c<63;c++)map[r][c]=0;
fill(31,32,33,79,1);fill(127,127,0,111,3);fill(64,127,0,0,3);fill(64,127,111,111,3);
{let k=4242;const R=()=>(k=(k*16807)%2147483647)/2147483647,bins=new Map();
for(let i=0;i<2500;i++){const c=1+(R()*254|0),r=1+(R()*222|0),forest=r>=34&&r<223,rad=forest?7.2:7.2,bx=Math.floor(c/6),by=Math.floor(r/6);if(!(forest||c>=65)||(c>=28&&c<=35))continue;let near=false;for(let yy=by-1;yy<=by+1&&!near;yy++)for(let xx=bx-1;xx<=bx+1&&!near;xx++)for(const[a,b]of bins.get(xx+','+yy)||[])if(Math.hypot(a-c,b-r)<rad){near=true;break}if(near)continue;const key=bx+','+by;if(!bins.has(key))bins.set(key,[]);bins.get(key).push([c,r]);map[r][c]=3}}
// O'rmon so'qmoqlari: g'orlar orasida burama yo'llar.
function forestTrail(a,b,seed){let k=seed,rand=()=>((k=(k*16807)%2147483647)/2147483647),steps=Math.max(Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1]))*3,x=a[0],y=a[1];for(let i=0;i<=steps;i++){const t=i/steps,tx=a[0]+(b[0]-a[0])*t,ty=a[1]+(b[1]-a[1])*t;x+=(tx-x)*.55+(rand()-.5)*.7;y+=(ty-y)*.55+(rand()-.5)*.7;for(let w=-1;w<=1;w++)for(let h=-1;h<=1;h++){const c=Math.round(x)+w,r=Math.round(y)+h;if(r>33&&r<223&&c>1&&c<255&&map[r]?.[c]!==undefined)map[r][c]=1}}}
// zindonlar: devorli toshloq maydon, janubida eshik
const DUN=[[12,45],[48,66],[75,42],[100,68],[117,45],[140,45],[165,65],[180,95],[145,115],[170,140],[110,130],[78,115],[92,150],[130,85],[155,15],[178,25],[130,151],[90,15],[65,135],[185,125],[218,48],[232,92],[210,178],[240,202],[196,214],[224,132],[205,18],[248,160],[200,75]];
for(let i=1;i<DUN.length;i++)forestTrail(DUN[i-1],DUN[i],700+i*31);
for(const[c,r]of DUN){fill(c-8,c+8,r-8,r+7,0);fill(c-6,c+6,r-5,r+5,7);fill(c-5,c+5,r-4,r+4,0);fill(c-1,c+1,r-5,r-5,0)}
// dunyo koordinatasi: y pastga o'sadi
const at=(c,r)=>({x:c*S,y:(ROWS-r)*S});
function canStand(x,y){if(typeof dg!='undefined'&&dg)return dunStand(x,y);if(typeof inside!='undefined'&&inside)return roomStand(x,y);if(typeof STALLS!='undefined'&&STALLS.some(p=>Math.abs(p.x-x)<84&&y<p.y+4&&y>p.y-40))return false;if(typeof HOUSES!='undefined'&&HOUSES.some(h=>Math.abs(h.x-x)<92&&y<h.y+2&&y>h.y-90))return false;if(typeof FOUNT!='undefined'&&Math.abs(FOUNT.x-x)<70&&Math.abs(FOUNT.y-y)<34)return false;if(typeof LIB!='undefined'&&Math.abs(LIB.x-x)<204&&y<LIB.y+2&&y>LIB.y-110)return false;if(typeof GUILD!='undefined'&&Math.abs(GUILD.x-x)<204&&y<GUILD.y+2&&y>GUILD.y-110)return false;if(typeof CARTS!='undefined'&&CARTS.some(p=>Math.abs(p.x-x)<52&&Math.abs(p.y-y)<14))return false;if(typeof FOLK!='undefined'&&[elder,...FOLK,...DRIVERS].some(p=>Math.abs(p.x-x)<24&&Math.abs(p.y-y)<12))return false;for(const dx of[-12,12])for(const dy of[-10,0]){const c=Math.floor((x+dx)/S),r=ROWS-1-Math.floor((y+dy)/S);if(!map[r]||map[r][c]===undefined||(map[r][c]>1&&map[r][c]!==3))return false}return true}

// ---------- grafika: barchasi bir marta chizib olinadi ----------
function rnd(seed){return()=>(seed=(seed*16807)%2147483647)/2147483647}
function canvas(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c}
// barg to'dalari: kichik piksel doiralar
function disc(x,col,cx,cy,r,p){x.fillStyle=col;for(let j=-r;j<=r;j+=p)for(let i=-r;i<=r;i+=p)if(i*i+j*j<=r*r)x.fillRect(Math.round((cx+i)/p)*p,Math.round((cy+j)/p)*p,p,p)}
function makeTree(seed){return canvas(144,174,x=>{const R=rnd(seed),px=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
x.fillStyle='#1e2a1455';x.beginPath();x.ellipse(72,161,46,11,0,0,7);x.fill();
// tana va ildizlar
for(let y=81;y<162;y+=3){const k=(y-81)/81,half=Math.round((10+k*k*k*18)/3)*3;px('#2e1a12',72-half-3,y,half*2+6,3);px('#6b4128',72-half,y,half*2,3);px('#8a5a34',72-half+3,y,6,3);px('#4a2c1c',72+half-9,y,9,3)}
for(const[a,b,w]of[[36,159,18],[90,159,18],[57,162,12],[78,162,12]]){px('#2e1a12',a,b,w,6);px('#6b4128',a+3,b,w-6,3)}
for(let i=0;i<14;i++)px('#3d2417',60+(R()*24|0),96+(R()*54|0),3,9);
const blobs=[[72,45,36],[42,60,27],[102,60,27],[54,33,24],[93,33,24],[30,81,18],[114,81,18],[60,81,24],[90,81,24],[72,24,21]];
for(const[a,b,r]of blobs)disc(x,'#13261f',a,b,r+3,3);
for(const[a,b,r]of blobs)disc(x,'#24503a',a,b,r,3);
for(const[a,b,r]of blobs)disc(x,'#356f3c',a-3,b-6,r-9,3);
// yaproqlar
for(const[n,col,up]of[[170,'#2c5f3b',4],[130,'#468a3e',-6],[70,'#63a844',-14],[30,'#8cc652',-20]])for(let i=0;i<n;i++){
const[a,b,r]=blobs[R()*blobs.length|0],t=R()*6.28,d=Math.sqrt(R())*(r-6);const lx=Math.round((a+Math.cos(t)*d)/3)*3,ly=Math.round((b+Math.sin(t)*d*.8+up)/3)*3;
px(col,lx,ly,9,3);px(col,lx+3,ly+3,6,3)}})}
const TREES=[makeTree(11),makeTree(97),makeTree(523)];
// trees.png: 5x5 daraxt (qator: o'rmon, sehrli, tropik, mavsumiy, mevali), katak 144x174
const treeArt=new Image();treeArt.src='trees.png';
function treeKind(c,r){let k;
if(c>=63){
if(DUN.some(([a,b])=>Math.hypot(a-c,b-r)<16))k=[5,6,7,8,9];// zindonlar atrofi: sehrli
else if(r<34)k=[10,11,12,13,14];// janubi-sharq: tropik va cho'l
else if(r>=88)k=[16,3,18];// shimoli-sharq: qorli tog'
else k=[0,1,2,4,15,17,19]}
else if(r<33)k=[20,21,22,23,24,15,0];// qishloq: mevali bog'
else if(r<64)k=[0,1,2,3,4];// o'rmon
else k=[15,17,18,19,0,4];// shahar
return k[(c*7+r*13+(c*r>>3))%k.length]}
function drawTree(c,r,x,y){const n=treeKind(c,r);
if(treeArt.complete&&treeArt.naturalWidth)g.drawImage(treeArt,n%5*144,(n/5|0)*174,144,174,x,y,144,174);
else g.drawImage(TREES[(c*5+r*3)%3],x,y)}
// yer: o't, soyali dog'lar, o't tutamlari, toshli yo'l
function tuft(x,a,b,dark,light){x.fillStyle=dark;x.fillRect(a,b+3,3,6);x.fillRect(a+6,b,3,9);x.fillRect(a+12,b+3,3,6);x.fillStyle=light;x.fillRect(a+6,b,3,3);x.fillRect(a-3,b,3,3);x.fillRect(a+15,b,3,3)}
function leaves(x,a,b,R){for(const[dx,dy]of[[0,3],[6,0],[12,3],[18,1]]){x.fillStyle='#3f5a2a';x.fillRect(a+dx-1,b+dy-1,8,9);x.fillStyle=R()<.5?'#678a3a':'#577a33';x.fillRect(a+dx,b+dy,6,6);x.fillStyle='#8aa84a';x.fillRect(a+dx+1,b+dy+1,3,2)}}
const worldBoundary=new Image();worldBoundary.src='world-boundary.webp';
const GROUND=canvas(COLS*32,ROWS*32,x=>{x.scale(2/3,2/3);const R=rnd(2026),W=COLS*S,H=ROWS*S,tile=(c,j)=>map[ROWS-1-j]?.[c];
x.fillStyle='#7d9547';x.fillRect(0,0,W,H);
for(let i=0;i<900;i++)disc(x,R()<.5?'#849c4a':'#778f44',R()*W,R()*H,9+R()*24,3);
// to'q yashil butasimon soyalar
for(let i=0;i<170;i++){const a=R()*W,b=R()*H;for(let k=0;k<9;k++)disc(x,'#687f3e',a+R()*60-30,b+R()*30-15,9+R()*12,3)}
for(let i=0;i<1500;i++)tuft(x,(R()*W/3|0)*3,(R()*H/3|0)*3,'#5d7636','#9bb457');
for(let i=0;i<90;i++){const a=(R()*W/3|0)*3,b=(R()*H/3|0)*3;x.fillStyle=R()<.5?'#f2e9a0':'#e9eef0';x.fillRect(a,b,3,3);x.fillRect(a+6,b+3,3,3)}
for(let j=0;j<ROWS;j++)for(let c=0;c<COLS;c++){const t=tile(c,j),a=c*S,b=j*S;
if(t==1){x.fillStyle='#c99f6e';x.fillRect(a,b,S,S);for(let y=0;y<S;y+=12)for(let i=-(y/12%2)*8;i<S;i+=16){const l=Math.max(i,0),w=Math.min(i+14,S)-l;if(w<5)continue;
x.fillStyle=['#dcb482','#d4aa78','#e2bd8c'][R()*3|0];x.fillRect(a+l+1,b+y+1,w-2,9);x.fillStyle='#ecca9a';x.fillRect(a+l+3,b+y+2,Math.max(w-8,2),2)}}
if(t==2){x.fillStyle='#3d7f96';x.fillRect(a,b,S,S);x.fillStyle='#4d93a8';for(let i=0;i<3;i++)x.fillRect(a+(R()*30|0),b+(R()*42|0),15,3)}}
// yo'l va suv chetiga o't
for(let j=0;j<ROWS;j++)for(let c=0;c<COLS;c++){const t=tile(c,j);if(t!=1&&t!=2)continue;const a=c*S,b=j*S,grass=(i,k)=>{const n=tile(i,k);return n!==undefined&&n!=t};
for(let i=0;i<S;i+=16){if(grass(c,j-1))leaves(x,a+i-4,b-5+(R()*4|0),R);if(grass(c,j+1))leaves(x,a+i-4,b+S-7+(R()*4|0),R);if(grass(c-1,j))leaves(x,a-10+(R()*4|0),b+i,R);if(grass(c+1,j))leaves(x,a+S-14+(R()*4|0),b+i,R)}}});
{const x=GROUND.getContext('2d'),R=rnd(5);for(let r=81;r<111;r++)for(let c=4;c<60;c++)if(map[r][c]==1){const a=c*S,b=(ROWS-1-r)*S;x.fillStyle='#8f8b80';x.fillRect(a,b,S,S);for(let j=0;j<S;j+=16)for(let i=0;i<S;i+=24){x.fillStyle=['#b9b4a4','#aea99a','#c4bfae'][R()*3|0];x.fillRect(a+i+1,b+j+1,22,14)}}}
{const x=GROUND.getContext('2d');for(const[c,r]of DUN){x.fillStyle='#4a4650';x.fillRect((c-5)*S,(ROWS-1-r-4)*S,11*S,9*S);x.fillStyle='#57525e';for(let i=0;i<99;i++)x.fillRect((c-5+i%11)*S+2,(ROWS-5-r+(i/11|0))*S+2,44,44)}}
// Foydalanuvchi yuborgan qoya/qirg'oq teksturasi: xaritaning to'rt chetida.
{const x=GROUND.getContext('2d');const edge=new Image();edge.src='world-boundary.webp';edge.onload=()=>{
// Sohilni cho'zib yubormasdan, asl nisbatini saqlagan holda takrorlaymiz.
const tileW=288,tileH=160;
const strip=(len)=>{for(let q=0;q<len;q+=tileW){const w=Math.min(tileW,len-q);x.drawImage(edge,0,0,edge.naturalWidth,edge.naturalHeight,q,0,w,tileH)}};
// Shimol: suv tashqarida, qum o'rmon tomonda.
x.save();strip(COLS*S);x.restore();
// Sharq: qirg'oq ichkariga qarab qum bilan tugaydi.
x.save();x.translate(COLS*S,0);x.rotate(Math.PI/2);strip(ROWS*S);x.restore();
// Janub: tasvir teskari aylantiriladi.
x.save();x.translate(COLS*S,ROWS*S);x.rotate(Math.PI);strip(COLS*S);x.restore();
// G'arb.
x.save();x.translate(0,ROWS*S);x.rotate(-Math.PI/2);strip(ROWS*S);x.restore();
}}
// ---------- qishloq aholisi ----------
const NAMES=["Munajjim", "Rohiba", "Buvi", "Tabib ayol", "Hokim", "Tegirmonchi", "Xizmatkor", "Rohib", "Folbin", "Keksa ovchi", "Dehqon", "Bog'bon", "Keksa temirchi", "Temirchi", "O'tinchi", "Toshtarosh", "Konchi", "Baliqchi", "Tikuvchi", "Kulol", "Mevafurush", "Novvoy", "Baliqfurush", "Qassob", "Sayyoh savdogar", "Kotib", "Olim", "Matochi", "Keksa muallim", "Kimyogar", "Sog'uvchi qiz", "Uy bekasi", "Cho'pon", "Gulchi qiz", "Shogird", "Bolalar", "Kamonchi", "Duradgor", "Soqchi", "Xizmatchi yigit", "Baxshi", "Sayohatchi", "Mirza qiz", "Kutubxonachi", "Sirli begona", "Sozanda", "Shifokor", "Sutchi ayol", "Bochkasoz", "Darvesh"],SAYS=["", "Xudo seni asrasin, bolam.", "Voy, ozib ketibsan. Ovqatlanib ol.", "Yara olsang, dori ichishni unutma.", "Ajdarni yengsang, qishloq seni unutmaydi.", "Tegirmon to'xtab qoldi, yo'llar xavfli.", "Bugun ish ko'p, kechqurun gaplashamiz.", "Qadimgi yozuvlarda ajdar haqida yozilgan.", "Taqdiring shimolda hal bo'ladi.", "Goblin izlari yo'l atrofida ko'p.", "Hosil yaxshi edi... goblinlar kelguncha.", "Sabzavot yangi uzilgan!", "Qilichingni asra, u oddiy temirdan emas.", "Zarba bergach, orqaga chekin.", "Ko'l bo'yidagi daraxtlar juda qari.", "Bu uylarning toshini men yo'nganman.", "Tog' ostidan g'alati tovush eshityapman.", "Ko'lda baliq kamayib qoldi.", "Kiyiming yirtilibdi, keyin tikib beraman.", "Ko'zalarimni sindirib qo'yma!", "Olma ol, yo'lda asqotadi.", "Issiq non bor! Kuchga kirib ol.", "Yangi baliq, arzon!", "Goblindan qo'rqmayman, pichog'im o'tkir.", "Ko'p yurtni ko'rdim, bunaqa ajdarni emas.", "Ismingni daftarga yozib qo'yay... eslaysanmi?", "Xotira yo'qolmaydi, u faqat yashirinadi.", "Qizil mato yaxshi omad keltiradi.", "Bilim ham qilichdek o'tkir bo'lishi kerak.", "Yashil damlamam hali tayyor emas.", "Sut ichasanmi?", "Yo'ldan adashma.", "Qo'ylarim shimoldan qochib keldi.", "Seni topganimizda bir nom takrorlayotgan eding.", "Men ham qilich yasashni o'rganyapman.", "Qahramon keldi! Qahramon keldi!", "Shimolda ehtiyot bo'l, o'q yetmas joylar bor.", "Ko'prik uchun yog'och yig'yapman.", "Shimol yo'li xavfli. O'zing bilasan.", "Ishlar tugamayapti.", "Sen haqingda qo'shiq to'qiyman.", "Uzoq yurtda xotirani tiklaydigan buloq bor deyishadi.", "Hammasini yozib boryapman.", "Kutubxonada eski xarita bor edi.", "...Seni taniyman. Lekin hali vaqti emas.", "Bir kuy chalib beraymi?", "Dam olish ham davo.", "Sut yangi, to'kib yubormay deb turibman.", "Bochkalar tayyor.", "Yo'lning oxiri boshlanishga olib boradi."];
const npc=new Image();npc.src='npc.png';
// qishloq bo'ylab joylar: yo'l va uylar bo'sh qoladi
const SPOTS=[];for(const r of[3.5,6.5,14.5,16.5,10.5,8.5])for(let c=5.5;c<=35;c+=2.3){const x=Math.floor(c);
if((x>=17&&x<=22)||((r==10.5||r==8.5)&&x>=11&&x<=29))continue;SPOTS.push([c+(SPOTS.length%3-1)*.25,r+(SPOTS.length%2)*.4])}
// ---------- savdo rastalari ----------
function makeStall(o){return canvas(156,138,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a*3,b*3,w*3,h*3)},O='#2a1a1c',dot=(c,a,b,w=3,h=3)=>{r(O,a,b-1,w,h+2);r(O,a-1,b,w+2,h);r(c,a,b,w,h);r('#ffffff88',a,b,1,1)};
for(const i of[3,46]){r(O,i-1,8,5,37);r('#8a5a32',i,9,3,35)}
// soyabon
r(O,0,1,52,13);for(let i=0;i<10;i++){const c=i%2?'#f1e6cc':o.c;r(c,1+i*5,2,5,11);r(c,2+i*5,13,3,2)}r('#00000030',1,9,50,4);r('#ffffff40',1,2,50,2);
// peshtaxta
r(O,1,31,50,14);r('#b07c46',2,32,48,4);r('#8a5a32',2,36,48,8);for(let i=12;i<48;i+=12)r('#6b4224',i,36,1,8);r(o.c,2,36,48,2);
for(const i of[9,41]){r(O,i,14,1,4);r(O,i-1,18,4,6);r('#ffd56a',i,19,2,4);r('#fff3b0',i,20,1,2)}
// mollar: ikki chetda, sotuvchi o'rtada ko'rinib turadi
for(const base of[4,34])for(let k=0;k<4;k++){const a=base+k*3.5|0,y=k%2?28:29;
if(o.g=='bread')dot('#d9973f',a,y,4,3);if(o.g=='fruit')dot(['#d93b30','#f2a62a','#d93b30','#8cc23c'][k],a,y);if(o.g=='veg')dot(['#5f9e35','#e8702a','#8a4f9e','#5f9e35'][k],a,y);
if(o.g=='fish'){dot('#8fb4c8',a,y+1,5,2);r('#5d849a',a+5,y,1,4)}if(o.g=='meat'){dot('#c4493f',a,y,4,3);r('#f4d8c8',a+1,y+1,2,1)}
if(o.g=='pot'){dot('#b4602f',a,y-1,3,4);r(O,a,y-2,3,1)}if(o.g=='cloth')dot(['#b8352c','#3f6ea5','#d9b040','#6a8a3c'][k],a,y-1,3,4);
if(o.g=='tool'){r('#8a5a32',a+1,y-3,1,6);dot('#9aa2b2',a,y-3,3,2)}}})}
const VENDORS=[[24,12.05,22,'bread','#b8452f','Novvoy: Issiq non bor! Kuchga kirib ol.'],[28,12.05,21,'fruit','#4d8a3a','Mevafurush: Olma ol, yo\'lda asqotadi.'],
[35.5,12.05,23,'fish','#3f6ea5','Baliqfurush: Yangi baliq, arzon!'],[39.5,12.05,24,'meat','#8a2f3a','Qassob: Goblindan qo\'rqmayman, pichog\'im o\'tkir.'],
[24,8.35,20,'pot','#b5702e','Kulol: Ko\'zalarimni sindirib qo\'yma!'],[28,8.35,13,'tool','#5a5f6e','Temirchi: Qilichingni asra, u oddiy temirdan emas.'],
[35.5,8.35,25,'cloth','#7a4a8f','Sayyor savdogar: Shimol yo\'li xavfli bo\'lib qoldi.'],[39.5,8.35,'d7','veg','#2f7a6a','Sabzavot sotuvchi: Yangi sabzavot!']];
const STALLS=VENDORS.map(([c,r,id,goods,col])=>({...at(c,r),img:makeStall({g:goods,c:col})}));
const FOLK=VENDORS.map(([c,r,id,goods,col,say])=>{const p=at(c,r);return{x:p.x,y:p.y-12,say,id:typeof id=='number'?id-1:null,n:id}});
const R={"horse":[0,0,119,92,60,92],"whitehorse":[121,0,141,91,70,91],"donkey":[264,0,99,83,50,83],"packdonkey":[365,0,102,82,51,82],"ox":[469,0,125,80,62,80],"chocobo":[596,0,96,93,48,93],"pony":[694,0,89,68,44,68],"cow":[785,0,112,71,56,71],"sheep":[899,0,78,61,39,61],"ram":[979,0,78,63,39,63],"pig":[1059,0,81,49,40,49],"goat":[1142,0,76,73,38,73],"shepherd":[1220,0,89,73,44,73],"cat":[1311,0,58,54,29,54],"rooster":[0,95,62,65,31,65],"hen":[64,95,91,58,46,58],"goose":[157,95,58,66,29,66],"piglet":[217,95,61,42,30,42],"hound":[280,95,97,60,48,60],"fluffy":[379,95,60,56,30,56],"bunny":[441,95,55,53,28,53],"squirrel":[498,95,62,53,31,53],"pigeon":[562,95,56,51,28,51],"fawn":[620,95,63,74,32,74],"hedgehog":[685,95,62,45,31,45],"dog":[749,95,74,58,37,58],"d0":[825,95,80,87,40,87],"d1":[907,95,92,81,46,81],"d2":[1001,95,49,77,24,77],"d3":[1052,95,61,88,30,88],"d4":[1115,95,69,83,34,83],"d5":[1186,95,61,86,30,86],"d6":[1249,95,76,85,38,85],"d7":[0,185,102,86,51,86],"c0":[104,185,104,73,52,73],"c1":[210,185,137,90,68,90],"c2":[349,185,122,96,61,96],"c3":[473,185,142,74,71,74],"c4":[617,185,130,96,65,96],"c5":[749,185,131,75,66,75],"c6":[882,185,123,78,62,78],"gwalk0":[1007,185,67,73,28,72],"gwalk1":[1076,185,69,73,28,72],"gwalk2":[1147,185,44,73,20,72],"gwalk3":[1193,185,59,73,24,72],"gwalk4":[1254,185,58,72,28,72],"gwalk5":[1314,185,67,74,24,73],"gatk0":[0,283,68,70,45,70],"gatk1":[70,283,89,65,35,65],"gatk2":[161,283,89,76,38,76],"gatk3":[252,283,94,66,38,66],"gatk4":[348,283,94,67,36,67],"gatk5":[444,283,54,69,27,69],"ghurt0":[500,283,68,75,38,74],"ghurt1":[570,283,93,65,54,64],"ghurt2":[665,283,94,52,54,50],"ghurt3":[761,283,93,38,44,37],"ghurt4":[856,283,65,47,32,47],"sbounce0":[923,283,65,48,34,45],"sbounce1":[990,283,67,39,34,37],"sbounce2":[1059,283,49,69,22,67],"sbounce3":[1110,283,64,47,32,66],"sbounce4":[1176,283,67,39,33,36],"sbounce5":[1245,283,65,47,32,44],"satk0":[1312,283,67,48,35,46],"satk1":[0,361,81,60,43,61],"satk2":[83,361,91,58,43,65],"satk3":[176,361,91,47,40,45],"satk4":[269,361,73,40,37,38],"satk5":[344,361,66,47,32,45],"spop0":[412,361,67,56,35,52],"spop1":[481,361,90,54,44,50],"spop2":[573,361,88,63,44,59],"spop3":[663,361,81,54,40,50],"spop4":[746,361,39,13,14,20],"spop5":[787,361,42,38,20,40]};
const CR={"atkf0":[0,0,62,77,40,77],"atkf1":[64,0,56,91,28,91],"atkf2":[122,0,98,85,43,86],"atkf3":[222,0,93,74,41,74],"atkf4":[317,0,91,72,37,73],"atkf5":[410,0,62,77,38,77],"atks0":[474,0,52,75,32,72],"atks1":[528,0,87,72,37,69],"atks2":[617,0,107,72,47,69],"atks3":[726,0,89,72,37,69],"atks4":[817,0,63,74,43,71],"atks5":[0,93,62,75,39,72],"blk0":[64,93,71,75,30,73],"blk1":[137,93,72,74,32,72],"blk2":[211,93,76,74,32,73],"blk3":[289,93,75,74,34,72],"blk4":[366,93,78,74,50,72],"mag0":[446,93,57,86,27,81],"mag1":[505,93,70,87,34,80],"mag2":[577,93,94,82,47,74],"mag3":[673,93,127,73,51,70],"mag4":[802,93,92,75,34,70],"mag5":[0,182,61,76,38,71],"roll0":[63,182,70,66,39,63],"roll1":[135,182,76,65,40,62],"roll2":[213,182,59,54,24,52],"roll3":[274,182,73,49,37,50],"roll4":[349,182,63,61,37,58],"roll5":[414,182,62,70,37,67],"ko0":[478,182,63,78,30,75],"ko1":[543,182,61,76,29,74],"ko2":[606,182,79,61,43,59],"ko3":[687,182,86,36,41,34],"ko4":[775,182,98,34,44,32]};const art3=new Image();art3.src='combat.png';
// kiyilgan narsalar rangi: [dubulg'a, sovut, plash, qalqon, etik, qurol, artefakt, shim]
const PAL=[['#8d8288','#4fb07a','#c4ccdd','#e3b84a','#7fb8e8'],['#d8663a','#8a68c4','#d0463a','#85a552','#8fc4e0'],['#c23a34','#4fc4a8','#a07c58','#e87228','#8c52c0'],['#a33a2a','#d2582a','#4a7fb8','#b89a6a','#7a4a9c'],
['#d0602c','#a8a8b0','#3fbf8a','#b8402e','#8fa8c8'],['#ff8a2a','#5fe07a','#c070ff','#ff5a4a','#9be04a'],['#ff8a2a','#ff5a4a','#c070ff','#ff8a2a','#ff5a4a'],['#6a7fc0','#8a68c4','#b85a48','#6f9a55','#7fb0c8']];
const col=(it,sl)=>it.c||PAL[sl][it.k%5];
const PARTS=['hero2_parts.png','combat_parts.png'].map(f=>{const i=new Image();i.src=f;return i}),PSLOT=[2,1,5,0,7,4];let lookC={key:''};
function looks(base,n){const key=PSLOT.map(sl=>equip[sl]?col(equip[sl],sl):'').join();if(key==',,,,,')return base;if(lookC.key!=key)lookC={key};if(lookC[n])return lookC[n];
const src=PARTS[n],W=base.width,H=base.height;if(!src.complete||!src.width||!base.complete||!W)return base;
const tmp=canvas(W,H,()=>{}),t=tmp.getContext('2d');return lookC[n]=canvas(W,H,x=>{x.drawImage(base,0,0);PSLOT.forEach((sl,i)=>{if(!equip[sl])return;t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(src,0,i*H,W,H,0,0,W,H);t.globalCompositeOperation='multiply';t.fillStyle=col(equip[sl],sl);t.fillRect(0,0,W,H);t.globalCompositeOperation='destination-in';t.drawImage(src,0,i*H,W,H,0,0,W,H);x.drawImage(tmp,0,0)})})}
function hspr(n,x,y,flip){const[a,b,w,h,ax,ay]=CR[n],k=1.05;g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);g.drawImage(looks(art3,1),a,b,w,h,-ax*k,-ay*k,w*k,h*k);g.restore()}
let orbs=[],magicWait=0;const LEN={heal:.8,burst:.8,atk:.36,mag:.6,roll:.45,hurt:.25,blk:9,ko:1.8};
const act=(name)=>{hero.act={name,t:0,face:hero.face}};
const busy=n=>hero.act&&(!n||hero.act.name==n);
function damage(d){if(busy('roll')||busy('ko'))return;hurtWait=.6;if(busy('blk'))return;wearArmor();hp=Math.max(0,hp-d);hurt=.2;if(!busy('mag'))act('hurt');ui()}
let burstWait=0,lastLv=1;
function burst(){if(dialog.length||busy('ko')||busy('roll'))return;if(lv<50){dialog=[`Kuchli sehr 50-levelda ochiladi. Hozir: ${lv}.`];ui();return}if(performance.now()<burstWait)return;burstWait=performance.now()+12000;act('burst');for(const e of[...enemies])if(Math.hypot(e.x-hero.x,e.y-hero.y)<230)hitFoe(e,10,0,0)}
function heldFace(){const up=keys.has('KeyW')||keys.has('ArrowUp'),down=keys.has('KeyS')||keys.has('ArrowDown'),left=keys.has('KeyA')||keys.has('ArrowLeft'),right=keys.has('KeyD')||keys.has('ArrowRight');if(up&&!down)return 0;if(down&&!up)return 2;if(left&&!right)return 1;if(right&&!left)return 3;return null}
function magic(){if(dialog.length||magicWait>0||busy('ko')||busy('roll'))return;const d=heldFace();if(d!==null)hero.face=d;magicWait=3;act('mag');if(hero.act&&hero.act.name==='mag')hero.act.face=hero.face}
function roll(){if(dialog.length||busy('ko')||busy('roll'))return;act('roll')}
const MOB=new Image();MOB.src='mob.png';
const GEAR=new Image();GEAR.src='gear.png';
const SLOT=['Dubulg\'a','Sovut','Plash','Qalqon','Qo\'lqop/etik','Qurol','Artefakt','Shim'];
let lv=1,xp=0,gear=[],equip={},clears=Array(DUN.length).fill(0),dg=null,dead=[];
const MAX_LV=10000000000000, needXP=()=>lv;
function itemDur(it){if(!it.maxDur){it.maxDur=Math.max(12,Math.round(30+it.lv*2));it.dur=it.maxDur}return it}
function wear(it,n=1){itemDur(it);it.dur=Math.max(0,it.dur-n);if(it.dur===0){say(`${SLOT[it.k>34?7:it.k/5|0]} sinib ketdi!`);return false}return true}
function wearWeapon(){const w=equip[5];if(w&&!wear(w))delete equip[5]}
function wearArmor(){for(const sl of [0,1,2,3,4,6,7]){const it=equip[sl];if(it&&!wear(it))delete equip[sl]}}
const rnd3=(a,b)=>a+(Math.random()*(b-a+1)|0),power=()=>lv+Object.values(equip).reduce((t,i)=>t+i.lv,0),mx=()=>100+(power()-1)*10,atk=()=>1+((power()-1)/3|0);
function reward(e){const up=n=>{lv=Math.min(MAX_LV,lv+n);hp=mx()};if(e.boss||e.big){const bossLv=e.bossLv||Math.max(50,Math.min(MAX_LV,lv*2));const n=Math.max(1,Math.floor(Math.log10(bossLv+1)));up(n);gold+=100*(e.tier+1);const give=(k,l)=>{gear.push(itemDur({k,lv:l}));return SLOT[k/5|0]+' LV'+l};const got=[give(rnd3(0,34),Math.max(1,Math.floor(bossLv/10))),give(rnd3(25,34),Math.max(1,Math.floor(bossLv/8)))];if(dg){const d=dg.d;clears[d]++;dialog=[`Boss LV${bossLv} yengildi! +${n} LV. ${got.join(', ')}`,'Zindon yangilanadi: keyingi safar maxluqlar kuchliroq.'];if(clears[d]%5==0){dg.raid=d;dialog.push('XAVF! Maxluqlar zindondan chiqib, qishloq va shaharga hujum qildi!')}}return}
// Har bir keyingi LV uchun aynan shu LV miqdorida oddiy maxluq o'ldiriladi.
if(++xp>=needXP()){xp=0;up(1);say(`Daraja oshdi: LV ${lv}`)}
if(Math.random()<.12){const it=itemDur({k:rnd3(0,39),lv:Math.max(1,lv)});gear.push(it);say('Topildi: '+SLOT[it.k/5|0]+' LV'+it.lv)}
if(dg){const d=dg.d;clears[d]++;dialog=[`Boss yengildi! +${n} LV. ${got.join(', ')}`,'Zindon yangilanadi: keyingi safar maxluqlar kuchliroq.'];if(clears[d]%5==0){dg.raid=d;dialog.push('XAVF! Maxluqlar zindondan chiqib, qishloq va shaharga hujum qildi!')}}}
// ---------- zindon ichi ----------
const DW=40,DH=40;
// yuqorida boss zali, pastda 13x10 katakli labirint (yo'lak 2 katak, devor 1 katak)
function makeMaze(seed){const R=rnd(seed*7919+13),G=Array.from({length:DH},()=>Array(DW).fill(1)),open=(i,j,w,h)=>{for(let y=j;y<j+h;y++)for(let x=i;x<i+w;x++)G[y][x]=0};
open(1,1,38,8);for(const i of[8,30])for(const j of[3,6])G[j][i]=G[j][i+1]=1;
const NX=13,NY=10,seen=new Set([6+9*NX]),st=[[6,9]],cell=(c,r)=>open(1+3*c,10+3*r,2,2),link=(c,r,a,b)=>{if(a!=c)open(3*Math.max(a,c),10+3*r,1,2);else open(1+3*c,9+3*Math.max(b,r),2,1)};
cell(6,9);while(st.length){const[c,r]=st[st.length-1],nb=[[c+1,r],[c-1,r],[c,r+1],[c,r-1]].filter(([a,b])=>a>=0&&b>=0&&a<NX&&b<NY&&!seen.has(a+b*NX));
if(!nb.length){st.pop();continue}const[a,b]=nb[R()*nb.length|0];seen.add(a+b*NX);cell(a,b);link(c,r,a,b);st.push([a,b])}
for(let k=0;k<14;k++){const c=R()*(NX-1)|0,r=R()*NY|0;link(c,r,c+1,r)}
const door=2+(R()*9|0);open(1+3*door,9,2,1);open(19,39,2,1);return G}
const dunTile=(i,j)=>dg.grid[j]?.[i]??1;
function dunStand(x,y){return[-12,12].every(a=>[-10,0].every(b=>dunTile(Math.floor((x+a)/S),Math.floor((y+b)/S))==0))}
const sees=(a,b)=>{if(!dg)return true;const n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/20);for(let k=1;k<n;k++)if(dunTile((a.x+(b.x-a.x)*k/n)/S|0,(a.y-6+(b.y-a.y)*k/n)/S|0))return false;return true};
// maxluq kuchi: zindon yangilanishi va qahramon LV ga qarab
const scale=t=>({hp:(1+t*.35)*(1+(power()-1)/14),dmg:(1+t*.2)*(1+(power()-1)/22)});
const bossLevel=()=>Math.max(50,Math.min(MAX_LV,Math.floor(lv*1.5)));
const caveBossStats=()=>{const bl=bossLevel(),scale=Math.pow(bl/50,1.18);return{lv:bl,hp:Math.min(1e18,Math.round(220*scale)),dmg:Math.min(1e9,Math.round(28*Math.pow(bl/50,.58)))}};
function dunMob(d,t,x,y,big){const k=scale(t),h=Math.round((big?220:24)*k.hp),e=foe(false,{x,y},'m'+(big?5+d:d));return Object.assign(e,{big,tier:t,hp:h,max:h,dmg:Math.round((big?28:16)*k.dmg)})}
function dunEnter(){const d=DUN.findIndex(([c,r])=>{const q=at(c+.5,r);return Math.hypot(hero.x-q.x,hero.y-q.y)<28});if(d<0)return;
const t=clears[d];dg={d,grid:makeMaze(d+1+t*5),seen:new Set(),back:{x:at(DUN[d][0]+.5,0).x,y:at(0,DUN[d][1]-2).y},enemies,drops};drops=[];orbs=[];corpses=[];
const cells=[];for(let r=0;r<9;r++)for(let c=0;c<13;c++)if(!(r>6&&c>3&&c<9))cells.push([c,r]);
enemies=[];const mobCount=rnd3(2,5);for(let n=0;n<mobCount&&cells.length;n++){const[c,r]=cells.splice(Math.random()*cells.length|0,1)[0];enemies.push(dunMob(d,t,(2+3*c)*S,(11+3*r)*S+20))}
const bs=caveBossStats(),boss=dunMob(d,t,20*S,4*S,true);Object.assign(boss,{boss:true,bossLv:bs.lv,hp:bs.hp,max:bs.hp,dmg:bs.dmg});enemies.push(boss);
Object.assign(hero,{x:20*S,y:39*S-4,face:0});say("Labirint: boss eng yuqoridagi zalda")}
// boss: yerga zarba (qizil doira) va joni yarmida yordamchilar
function bossAI(dt){for(const e of[...enemies]){if(!e.boss&&!e.big)continue;const n=Math.hypot(hero.x-e.x,hero.y-e.y);
if(e.slam>0){e.slam-=dt;if(e.slam<=0&&n<135)damage(Math.round((e.dmg||32)*1.3))}else if(n<190&&sees(e,hero)&&(e.slamW=(e.slamW??2)-dt)<0){e.slam=1;e.slamW=5}
if(!e.enraged&&e.hp<e.max/2){e.enraged=true;say('Boss g\'azablandi!');for(const dx of[-70,0,70]){const m=dg?dunMob(dg.d,e.tier,e.x+dx,e.y+40):foe(false,{x:e.x+dx,y:e.y+40},'gob');if(canStand(m.x,m.y))enemies.push(m)}}}}
function leave(){const{back:b,enemies:en,drops:dr,raid}=dg;gear.length>60&&gear.sort((a,b)=>b.lv-a.lv).splice(60);dg=null;enemies=en;drops=dr;orbs=[];toast={t:0,s:''};corpses=[];Object.assign(hero,b);if(raid!=null)startRaid(raid);ui()}
function startRaid(d){for(const[c,r]of[[30,16],[34,20],[31,24],[30,89],[34,93],[32,99]]){const e=foe(false,at(c,r),'m'+d);Object.assign(e,{raid:true,hp:28,max:28,dmg:16});freeSpot(e);enemies.push(e)}}
function raidAI(dt){const rs=enemies.filter(e=>e.raid);if(!rs.length){if(dead.length)WALK.push(...dead.splice(0));return}
for(const e of rs){const near=p=>Math.hypot(p.x-e.x,p.y-e.y),v=[...WALK].sort((a,b)=>near(a)-near(b))[0];e.hunt=!!v&&near(v)<400&&near(v)<near(hero);if(!e.hunt)continue;e.anim+=dt;e.moving=true;e.left=v.x<e.x;const n=near(v);if(n<34){dead.push(...WALK.splice(WALK.indexOf(v),1));continue}const x=e.x+(v.x-e.x)/n*80*dt,y=e.y+(v.y-e.y)/n*80*dt;if(canStand(x,e.y))e.x=x;if(canStand(e.x,y))e.y=y}}
function drawDun(W,H,cl){const ox=Math.round(cl(hero.x,W,DW*S)),oy=Math.round(cl(hero.y,H,DH*S)),t=performance.now()/150|0,list=[];box('#100e16',0,0,W,H);g.save();g.translate(-ox,-oy);
for(let j=Math.max(0,oy/S|0);j<Math.min(DH,(oy+H)/S+1);j++)for(let i=Math.max(0,ox/S|0);i<Math.min(DW,(ox+W)/S+1);i++){const k=dunTile(i,j),x=i*S,y=j*S;
if(k==1){box('#26232f',x,y,S,S);box('#4d4a5c',x+2,y+2,44,20);box('#413e4f',x+2,y+25,20,21);box('#413e4f',x+26,y+25,20,21);if(j<DH-1&&dunTile(i,j+1)==0&&i%5==2){box('#5a3320',x+21,y+22,6,18);box(t%2?'#ffb13b':'#ff7b2b',x+18,y+10+t%3,12,14);disc(g,'#ffb13b22',x+24,y+18,42,6)}}
else if(k==2){box('#22496b',x,y,S,S);box('#3f7ea6',x+(t+i*3)%5*7,y+20,14,3)}
else{box('#5d5a6e',x,y,S,S);box('#676478',x+2,y+2,44,44);if((i*7+j*13)%29==0){box('#2c1712',x+12,y+14,24,28);box('#8a5232',x+15,y+17,18,22)}}}
for(const e of enemies)list.push(foeItem(e));for(const d of drops)list.push([d.y,()=>g.drawImage(ITEMI,d.i*70,0,70,70,d.x-18,d.y-34,36,36)]);
for(const o of orbs)list.push([o.y+32,()=>disc(g,'#6fd0ff',o.x,o.y,12,3)]);for(const e of enemies)if(e.slam>0)slamRing(e);list.push([hero.y,drawHero]);list.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());g.restore()}
function slamRing(e){g.fillStyle=`rgba(255,40,30,${.15+(1-e.slam)*.35})`;g.strokeStyle='#ff5040';g.lineWidth=3;g.beginPath();g.ellipse(e.x,e.y,135,135,0,0,7);g.fill();g.stroke()}
function hitFoe(e,n,fx,fy){wearWeapon();e.hp-=n*atk();e.stun=.25;e.flash=.15;e.atk=0;if(e.hp<=0){slain++;if(!e.boss)drops.push({x:e.x,y:e.y,i:(e.type=='slime'?8:0)+(Math.random()**2*8|0)});enemies.splice(enemies.indexOf(e),1);reward(e);if(!e.boss&&e.type[0]!='m')corpses.push({type:e.type,x:e.x,y:e.y,t:0,left:e.left});
if(e.boss){quest=4;dialog=["Ajdar yiqildi! Qishloq qutqarildi. G'ALABA!"]}else if(e.type!='slime'){kills++;if(quest==1&&kills>=5)quest=2}ui()}}
const art2=new Image();art2.src='world.png';
function spr(n,x,y,k,flip){const[a,b,w,h,ax,ay]=R[n];g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);g.drawImage(art2,a,b,w,h,-ax*k,-ay*k,w*k,h*k);g.restore()}
// hayvonlar: [rasm, ustun, qator, o'lcham, gapi]
const ANIMALS=[['horse',6,12,1.1,'Ot: Iihaha!'],['whitehorse',57,12,1.1,'Oq ot: Pr-r-r!'],['donkey',13,11,1,'Eshak: Hang-hang!'],['packdonkey',48,11,1,'Yuk eshagi: Hang!'],
['ox',56,21,1.1,'Ho\'kiz: Mo\'-o\'!'],['pony',8,28,.95,'Toycha: Iiha!'],['cow',6,22,1.1,'Sigir: Mo\'!'],['sheep',10,21,.95,'Qo\'y: Ba-a!'],['ram',13,23,.95,'Qo\'chqor: Ba-a-a!'],
['pig',55,27,.9,'Cho\'chqa: Xur-xur!'],['goat',58,24,.95,'Echki: Me-e!'],['shepherd',30,14,.95,'Qo\'riqchi it: Vov! (Dumini likillatdi)'],['cat',21,21,.7,'Mushuk: Miyov.'],['rooster',47,4,.75,'Xo\'roz: Qu-qu-qu!'],
['hen',50,4,.75,'Tovuq va jo\'jalar: Qo-qo, chip-chip!'],['goose',15,32,.8,'G\'oz: G\'a-g\'a!'],['piglet',52,28,.75,'Cho\'chqa bolasi: Xur!'],['hound',13,4,.95,'Ovchi it: Vov-vov!'],['fluffy',42,21,.7,'Paxmoq mushuk: Mr-r-r...'],
['bunny',22,29,.65,'Quyoncha qochib ketmoqchi.'],['squirrel',44,29,.7,'Olmaxon yong\'oq yashirmoqda.'],['pigeon',33.5,11,.6,'Kaptar: Gu-gu.'],['fawn',52,33,.9,'Ohu bolasi sizga qarab qoldi.'],['hedgehog',6,28,.7,'Tipratikan yumaloq bo\'lib oldi.'],['dog',40,4,.85,'Daydi it: Vov!']]
.map(([n,c,r,k,say])=>({...at(c,r),n,k,say,hx:at(c,r).x,hy:at(c,r).y,vx:0,vy:0,wait:Math.random()*3,flip:false}));
// aravakashlar va aravalar
const DRIVERS=[[20,13,3,'Aravakash: Molni bozorga yetkazib berdim.']].map(([c,r,i,say])=>({...at(c,r),n:'d'+i,say}));
const CARTS=[[13,13.7,6],[19.5,11,0],[44,12.4,1],[49.5,13,5]].map(([c,r,i])=>({...at(c,r),n:'c'+i}));
// uy yoki suv ustiga tushib qolgan hayvonni bo'sh joyga suramiz
function freeSpot(p){for(let d=0;d<400;d+=24)for(let t=0;t<6.3;t+=.8){const x=p.x+Math.cos(t)*d,y=p.y+Math.sin(t)*d;if(canStand(x,y)){p.x=p.hx=x;p.y=p.hy=y;return}}}
function updateAnimals(dt){for(const a of ANIMALS){if((a.wait-=dt)<0){a.wait=1+Math.random()*3;const go=Math.random()<.5,t=Math.random()*6.28;a.vx=go?Math.cos(t)*22:0;a.vy=go?Math.sin(t)*14:0;
if(Math.hypot(a.x-a.hx,a.y-a.hy)>60){a.vx=Math.sign(a.hx-a.x)*22;a.vy=Math.sign(a.hy-a.y)*14}}
if(Math.hypot(hero.x-a.x,hero.y-a.y)<40)continue;const x=a.x+a.vx*dt,y=a.y+a.vy*dt;if(canStand(x,y)){a.x=x;a.y=y}if(a.vx)a.flip=a.vx>0}}
// ---------- uylar ----------
function makeHouse(o){return canvas(192,204,x=>{const R=rnd(o.seed),r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a*3,b*3,w*3,h*3)},O='#2a1a1c';
x.fillStyle='#0004';x.fillRect(12,192,174,12);
// mo'ri
r(O,44,3,10,22);r('#8b8480',45,4,8,21);for(let j=6;j<24;j+=4)r('#6e6663',45,j,8,1);r(O,43,2,12,3);
// devor
r(O,5,32,54,34);
if(o.wall=='stone'){r('#8d8580',6,33,52,32);for(let j=33;j<65;j+=4)for(let i=6-(j%8?3:0);i<58;i+=7){const a=Math.max(i,6),w=Math.min(i+6,58)-a;if(w>1){r(['#a59c94','#968d86','#b0a79e'][R()*3|0],a,j,w,3)}}}
else if(o.wall=='wood'){r('#9a6438',6,33,52,32);for(let j=36;j<65;j+=4)r('#6f4426',6,j,52,1)}
else{r('#ead9b4',6,33,52,32);r('#5f3b24',6,33,52,2);r('#5f3b24',6,47,52,2);for(const i of[6,18,44,56])r('#5f3b24',i,33,2,32);r('#8d8580',6,57,52,8);for(let i=8;i<58;i+=8)r('#6e6663',i,57,1,8)}
// eshik
r(O,26,45,13,21);r(O,28,43,9,2);r('#8a4f28',27,46,11,19);r('#8a4f28',29,44,7,2);r('#6b3a1c',32,45,1,20);r('#f2c85a',35,56,2,2);r('#8d8580',24,65,17,2);
// derazalar va gullar
for(const i of[10,44]){r(O,i,45,12,11);r('#e9d7a8',i+1,46,10,9);r('#5c87b8',i+2,47,8,7);r('#9cc4e8',i+2,47,3,3);r('#e9d7a8',i+5,47,1,7);r('#e9d7a8',i+2,50,8,1);
r('#7a4a2a',i,56,12,3);for(let k=0;k<5;k++){r('#4d8a35',i+1+k*2,55,2,1);r(o.flower,i+1+k*2,54,1,1)}}
// bochka
if(o.seed%2){r(O,52,51,11,16);r('#a8663a',53,52,9,14);for(const j of[54,62])r('#5d5a60',53,j,9,1);r('#c4855a',55,52,2,14)}
// tom
const tile=(y,l,w)=>{r(O,l-1,y,w+2,1);r(o.roof,l,y,w,1)};
if(o.gable){for(let y=8;y<44;y++){const half=Math.min(32,Math.round((y-7)*.95));tile(y,32-half,half*2);if(y%5==0)r(o.dark,32-half,y,half*2,1);else for(let i=32-half+((y/5|0)%2)*3;i<32+half;i+=6)r(o.dark,i,y,1,1)}
for(let y=20;y<43;y++){const half=Math.round((y-19)*.85);r(O,32-half-2,y,half*2+4,1);r('#ead9b4',32-half,y,half*2,1)}
r(O,28,28,9,9);r('#e9d7a8',29,29,7,7);r('#5c87b8',30,30,5,5);r('#e9d7a8',32,30,1,5);r('#e9d7a8',30,32,5,1)}
else{for(let y=12;y<39;y++){const inset=Math.max(0,Math.round((24-y)*.7));tile(y,2+inset,60-inset*2);if(y%5==1)r(o.dark,2+inset,y,60-inset*2,1);else for(let i=4+inset+((y/5|0)%2)*3;i<60-inset;i+=6)r(o.dark,i,y,1,1)}
r(o.light,11,12,42,2);r(O,2,39,60,2);r(o.dark,3,39,58,1)}})}
const ROOF=[['#b0442f','#7c2a22','#d9694a'],['#3f6ea5','#2a4a73','#6c99cc'],['#b5702e','#7f4a1d','#d99a4c'],['#3f8076','#285650','#65aa9c'],['#8a4f8e','#5d3262','#b277b4']];
const HOUSES=[[8, 19], [15, 19], [22, 19], [37, 19], [44, 19], [51, 19], [11, 27], [19, 27], [41, 27], [49, 27], [8, 9], [15, 9], [45, 9], [52, 9]]
.map(([c,r],i)=>({x:(c+2)*S,y:(ROWS-r)*S,img:makeHouse({seed:i*31+5,gable:i%3==1,wall:['stone','frame','wood'][i%3],roof:ROOF[i%5][0],dark:ROOF[i%5][1],light:ROOF[i%5][2],flower:['#e8556a','#f4d24a','#f2f2f2'][i%3]})}));
// ---------- shahar ----------
function townHouse(i){return canvas(192,276,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},O='#2a1a1c',[rf,dk,lt]=ROOF[[0,2,1,0,4,3][i%6]],wall=['#b0694c','#d8c39a','#9b9590','#a85a44'][i%4],top=96;
r(O,9,top-3,174,183);r(wall,12,top,168,177);for(let y=top+9;y<270;y+=12)for(let a=12+(y%24?0:12);a<174;a+=24)r('#0000001c',a,y,21,3);
for(let k=0;k<9;k++){const in_=(8-k)*6;r(O,in_,15+k*9,192-in_*2,12);r(k%2?rf:dk,in_+3,18+k*9,186-in_*2,6);r(lt,in_+3,18+k*9,186-in_*2,2)}
r(O,135,3,24,42);r('#8d8a86',138,6,18,36);
for(const y of[108,153])for(const a of[24,81,138]){r(O,a-3,y-3,36,36);r('#f3d98a',a,y,30,30);r('#5a3320',a+13,y,4,30);r('#5a3320',a,y+13,30,4);r('#7a4a2a',a-6,y+33,42,6)}
const aw=['#c23b30','#3f8076','#3f6ea5'][i%3];for(let a=12;a<180;a+=21){r(O,a,192,21,27);r((a-12)/21%2?'#f1e6cc':aw,a,195,21,21)}
r(O,78,222,36,54);r('#8a5232',81,225,30,51);r('#f4d24a',102,249,5,6);for(const a of[24,135]){r(O,a,228,36,33);r('#9fd0e0',a+3,231,30,27)}})}
const TOWN=[];for(const[j,[r,cs]]of[[83,[6,12,18,24,36,42,48,54]],[91,[6,12,18,42,48,54]],[97,[6,12,18,42,48,54]],[103,[36,54]]].entries())for(const[k,c]of cs.entries())TOWN.push({x:(c+2)*S,y:(ROWS-r)*S,img:townHouse(j*2+k)});
const FOUNT={x:32*S,y:(ROWS-95)*S},LIB={x:32*S,y:(ROWS-105)*S};
const bigB=title=>canvas(408,330,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},O='#2a1a1c';
r(O,9,117,390,213);r('#cdbb95',12,120,384,210);for(let k=0;k<12;k++){const i=(11-k)*10;r(O,i,k*10,408-i*2,13);r(k%2?'#4a5a72':'#3b485e',i+3,k*10+3,402-i*2,7)}
r(O,171,42,66,66);r('#f1e6cc',177,48,54,54);r(O,202,54,4,24);r(O,202,74,20,4);
for(const a of[30,87,282,339]){r(O,a-3,159,45,93);r('#f3d98a',a,162,39,87);r('#5a3320',a+18,162,3,87);r('#5a3320',a,204,39,3)}
for(const a of[141,252]){r(O,a-3,135,21,195);r('#e8dfc6',a,138,15,189)}
r(O,171,219,66,111);r('#6a3b24',177,225,54,105);r('#f4d24a',219,279,6,9);r('#5a3320',141,183,126,27);x.fillStyle='#ffe9b0';x.font='bold 16px monospace';x.textAlign='center';x.fillText(title,204,202)});
const LIBIMG=bigB('KUTUBXONA'),GIMG=canvas(408,330,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},O='#2a1a1c',roof=(cx,top,half,h)=>{for(let y=0;y<h;y+=12){const w=half*(.45+.55*y/h)|0;r(O,cx-w-3,top+y,w*2+6,15);r('#a32f2c',cx-w,top+y+2,w*2,9);for(let a=cx-w;a<cx+w-3;a+=18)r('#7c2224',a+(y%24?9:0),top+y+2,3,9)}};
roof(75,132,69,108);roof(333,132,69,108);for(const a of[30,285]){r(O,a-3,237,99,93);r('#e8d6ac',a,240,93,66);r('#7e7fb0',a,306,93,24);r('#8fb4e0',a+33,252,27,39)}
r(O,105,99,198,231);r('#f0deb4',108,102,192,225);r('#7e7fb0',108,288,192,39);roof(204,6,123,108);for(const a of[129,255]){r(O,a-3,102,30,81);r('#a32f2c',a,105,24,72);r('#e3b84a',a+9,129,6,24)}
for(const a of[165,219]){r(O,a-3,117,30,48);r('#8fb4e0',a,120,24,42)}r(O,117,186,174,42);r('#c9a878',120,189,168,36);x.fillStyle=O;x.font='bold 24px monospace';x.textAlign='center';x.fillText('GILDIYA',204,216);r('#7e7fb0',159,240,90,90);r(O,171,252,66,78);r('#8a5232',177,258,54,72);r('#f4d24a',216,294,6,9)}),GUILD={x:48*S,y:(ROWS-103)*S};
// ---------- qahramonning uyi ----------
const DOOR={x:24*S,y:(ROWS-19)*S};           // shimoliy qatordagi uchinchi uy
let inside=false,back=null;
const RW=672,RH=528;
// to'siqlar: [x, y, kenglik, balandlik]
const SOLID=[[36,150,108,120],[180,144,24,150],[228,144,120,48],[384,144,96,30],[540,144,96,150],[270,285,96,48],[480,372,156,42],[60,378,84,42],[390,286,60,16]];
const SOLID_LIB=[[48,144,156,66],[222,144,66,42],[120,264,240,60],[48,390,96,54],[192,390,72,54],[528,300,90,66]];
const SOLID_G=[[228,192,216,66],[408,336,150,60],[72,144,120,30],[480,144,120,30]];
function roomStand(x,y){if(x>312&&x<360&&y>=460&&y<=524)return true;if(x<48||x>624||y<168||y>468)return false;return!(inside=='lib'?SOLID_LIB:inside=='guild'?SOLID_G:SOLID).some(([a,b,w,h])=>x>a-14&&x<a+w+14&&y>b&&y<b+h+10)}
const R2=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},O2='#2c1712';
const block=(c,x,y,w,h)=>{R2(O2,x-3,y-3,w+6,h+6);R2(c,x,y,w,h)};
function barrel(x,y){block('#a8663a',x+3,y,36,48);R2('#8a4f2a',x+12,y,3,48);R2('#8a4f2a',x+27,y,3,48);R2('#5d5a60',x+3,y+9,36,5);R2('#5d5a60',x+3,y+34,36,5);R2('#c4855a',x+9,y+3,24,4)}
const ROOMBG=canvas(RW,RH,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},R=rnd(77),O='#2c1712';
r(O,0,0,RW,492);r('#c9915f',12,12,648,468);
// pol taxtalari
for(let y=144;y<480;y+=24){r('#8d5436',24,y,624,24);r('#9c6040',24,y+2,624,9);r('#6b3d28',24,y+22,624,2);for(let i=24+R()*80;i<640;i+=96+R()*60)r('#6b3d28',i|0,y,3,22)}
// devor
r('#a9693f',24,24,624,120);for(let y=36;y<144;y+=18)r('#8a5232',24,y,624,3);for(const a of[24,192,360,516,636]){r(O,a-3,24,18,120);r('#7a4428',a,24,12,120)}r(O,24,141,624,6);
// eshik
r(O,297,480,78,48);r('#8d5436',300,468,72,60);for(let y=480;y<528;y+=16)r('#6b3d28',300,y,72,3);
// kamon, o'qlar va shox (devorda)
for(const a of[246,306]){r(O,a,48,6,72);r('#d09a52',a+1,49,4,70);r('#d09a52',a+5,52,7,5);r('#d09a52',a+5,111,7,5);r('#efe6d0',a+12,56,2,56)}
r('#efe2c4',408,54,6,30);r('#efe2c4',450,54,6,30);r('#efe2c4',396,48,12,6);r('#efe2c4',456,48,12,6);r('#efe2c4',396,66,18,6);r('#efe2c4',450,66,18,6);r('#efe2c4',414,78,36,6);r(O,417,81,30,33);r('#8b5a3a',420,84,24,27);r(O,425,92,3,3);r(O,437,92,3,3);r('#e6c9a0',428,102,9,9);
// terilar
for(const[a,c]of[[552,'#b98a58'],[594,'#7d6a5a']]){r(O,a-2,40,34,82);r('#6b3d28',a-4,42,38,4);r(c,a,48,30,66);r('#00000025',a+12,52,5,56)}
// shkaf idishlar bilan
r(O,57,51,102,54);r('#7a4428',60,54,96,48);r('#5a2f1c',60,78,96,5);for(const[a,c]of[[72,'#d9822b'],[96,'#c9b04a'],[120,'#3f5f9a']]){r(O,a-2,56,15,23);r(c,a,60,11,18)}
// ko'k gilam
r('#27365f',42,174,120,126);r('#c9b8a0',48,180,108,114);r('#34477a',54,186,96,102);for(let y=198;y<282;y+=24)for(let a=66;a<144;a+=24)r('#8a9ac4',a,y,6,6);
// ayiq terisi
r('#4a2e20',252,372,150,66);r('#6b4630',264,378,126,54);for(const[a,b]of[[240,366],[390,366],[240,426],[390,426]])r('#4a2e20',a,b,24,18);r('#4a2e20',312,348,30,30);r('#6b4630',318,354,18,20)});
// mebel: [pastki qirra, chizish]
const ITEMS=[
[270,()=>{block('#6b3d28',54,168,90,102);block('#f2e6d2',60,174,78,90);block('#ffffff',72,180,54,24);block('#3f7a58',60,216,78,48);R2('#57966f',60,216,78,9)}],
[294,()=>{block('#8a5232',180,150,24,144);R2('#c4855a',183,150,18,144)}],
[192,()=>{block('#8d8580',228,66,120,126);R2('#6e6663',228,108,120,6);block('#1d1210',252,126,72,60);const f=performance.now()/120|0;R2('#e8572a',264,156+f%2*3,48,30-f%2*3);R2('#f7a531',276,162-f%3*3,24,24+f%3*3);R2('#ffe27a',282,174,12,12);R2('#5a3320',258,180,60,9);block('#7a4428',222,60,132,12)}],
[174,()=>{block('#8a5232',384,144,96,30);R2('#c4855a',384,144,96,9);R2('#d8dce6',396,156,30,5);R2('#5a3320',426,154,14,9);R2('#d8dce6',450,150,6,18)}],
[294,()=>{barrel(540,150);barrel(588,156);barrel(540,210);barrel(588,234)}],
[333,()=>{block('#7a4428',282,306,12,27);block('#7a4428',342,306,12,27);block('#b07c46',270,285,96,30);R2('#c99a5e',270,285,96,8);block('#d9973f',288,291,24,12);block('#9aa2b2',330,288,12,15)}],
[302,()=>{block('#9a6434',402,282,36,20);R2('#b98446',402,282,36,6)}],
[414,()=>{block('#8a5232',480,372,156,42);R2('#c4855a',480,372,156,12);for(const a of[498,522,546]){R2('#d8dce6',a,378,6,24);R2('#5a3320',a-3,396,12,9)}block('#9aa2b2',576,381,18,18);R2('#d8dce6',606,378,18,6)}],
[420,()=>{block('#8a5232',66,378,30,42);for(const a of[69,78,87]){R2('#d09a52',a,348,3,33);R2('#c23b30',a-3,345,9,9)}block('#a8663a',108,390,36,30);R2('#c4855a',108,390,36,8)}]];
const LIBBG=canvas(RW,RH,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},R=rnd(9),O='#2c1712';
r(O,36,24,600,456);r('#e4d3ae',48,36,576,132);r('#8a5a30',48,168,576,300);for(let y=168;y<468;y+=18)r('#74481f',48,y,576,3);
r(O,69,189,426,207);r('#3d4470',72,192,420,201);
const shelf=(a,b,w,h)=>{r(O,a-3,b-3,w+6,h+6);r('#9a6434',a,b,w,h);for(let y=b+6;y+24<b+h;y+=30){r('#3a2012',a+6,y,w-12,24);for(let i=a+9;i<a+w-12;i+=8){const t=R()*6|0;r(['#b0442f','#3f6ea5','#4f7d46','#c9a05a','#8a4f8e','#ddd0b0'][t],i,y+t%3*2,6,24-t%3*2)}}};
shelf(48,72,156,138);shelf(222,96,66,90);shelf(528,72,96,120);shelf(120,258,240,66);shelf(48,384,96,60);shelf(192,384,72,60);
for(const a of[318,390,462]){r(O,a-3,51,48,120);r('#f6e7a0',a,54,42,114);for(let y=66;y<168;y+=18)r('#b99a55',a,y,42,3);r('#b99a55',a+20,54,3,114);r('#ffee9930',a,171,42,120)}
r(O,294,60,21,135);r('#9a6434',297,63,15,129);r('#f1e6cc',297,72,15,15);
r(O,525,297,96,72);r('#a8763e',528,300,90,66);r('#b0442f',546,312,30,18);
r('#8a5a30',312,468,48,56)});
const GBG=canvas(RW,RH,x=>{const r=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},O='#2c1712';
r(O,36,24,600,456);r('#e4c9a0',48,36,576,132);r('#9a5238',48,168,576,300);for(let y=168;y<468;y+=24){r('#6e3525',48,y,576,3);for(let a=48+(y%48?48:0);a<624;a+=96)r('#6e3525',a,y,3,24)}
for(const a of[48,180,480,612])r('#6a2f28',a,36,12,132);for(const a of[72,480]){r(O,a,66,120,93);r('#a0643a',a+6,72,108,81);for(let i=0;i<3;i++)r('#efe2c0',a+18+i*32,84+(i%2)*18,24,33)}
for(const a of[210,402]){r(O,a,60,60,114);for(let y=66;y<156;y+=30)for(let i=0;i<5;i++)r(['#b0442f','#3f6ea5','#4f7d46','#c9a05a','#8a4f8e'][(i+y)%5],a+8+i*9,y,7,24)}
r(O,297,36,78,129);r('#a32f2c',300,36,72,123);r('#e3b84a',321,72,30,30);r('#a32f2c',327,78,18,18);r('#e3b84a',333,60,6,72);
r(O,225,189,222,72);r('#8a4a2a',228,192,216,63);r('#b26b3a',228,192,216,15);for(const a of[246,420]){r('#e3b84a',a,180,6,27);r('#ffe9b0',a-6,168,18,12)}
r(O,405,333,156,66);r('#8a4a2a',408,336,150,60);for(const a of[420,522])r('#e3b84a',a,348,18,21);r(O,564,420,30,36);r('#4f7d46',555,390,48,36);r('#9a5238',312,468,48,56)});
function drawRoom(W,H,cl){box('#140d0c',0,0,W,H);const ox=Math.round(cl(hero.x,W,RW)),oy=Math.round(cl(hero.y-40,H,RH));g.save();g.translate(-ox,-oy);g.drawImage(inside=='lib'?LIBBG:inside=='guild'?GBG:ROOMBG,0,0);
const at2=(id,x,y)=>[y,()=>g.drawImage(npc,id%10*100,(id/10|0)*100,100,100,x-43,y-83,86,86)];
const list=inside=='guild'?[at2(42,336,194),at2(38,390,390),at2(36,576,390),at2(41,480,336),at2(47,150,230)]:inside=='lib'?[[300,()=>{box('#0003',552,296,40,8);g.drawImage(npc,100,0,100,100,529,218,86,86)}]]:ITEMS.map(([y,f])=>[y,f]);
list.push([hero.y,drawHero]);list.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());g.restore()}
// ---------- dushmanlar chiqadigan joylar ----------
// Hozircha bo'sh. Namuna: {type:'gob', c:20, r:45, radius:5, count:8}
//   type: 'gob' yoki 'slime'; c,r: markaz katagi; radius: kataklarda; count: nechta
const SPAWNS=[];{let k=0;for(let j=0;j<12;j+=2)for(let i=1;i<31;i+=4){if(j==0&&i>3&&i<12)continue;SPAWNS.push({type:k++%3?'gob':'slime',c:4+(i+(j%4?2:0))%31*4,r:34+j*4,radius:3,count:3})}}
function spawnEnemies(zones=SPAWNS){const out=[];let group=0;
for(const z of zones){let left=z.count;while(left>0){
// ba'zan yolg'iz, ba'zan 3-5 talik to'da
const n=Math.min(left,Math.random()<.5?1:3+(Math.random()*3|0));left-=n;group++;
let home,tries=0;do{const t=Math.random()*6.28,d=Math.random()*z.radius*S,m=at(z.c,z.r);home={x:m.x+Math.cos(t)*d,y:m.y+Math.sin(t)*d}}while(!canStand(home.x,home.y)&&++tries<60);
if(tries>=60)continue;const pack={x:home.x,y:home.y,hx:home.x,hy:home.y,vx:0,vy:0,wait:0,range:z.radius*S,alert:0};
for(let i=0;i<n;i++){const t=i*6.28/n,p={x:home.x+(n>1?Math.cos(t)*34:0),y:home.y+(n>1?Math.sin(t)*26:0)};
const e=foe(false,canStand(p.x,p.y)?p:home,z.type);e.group=group;e.pack=pack;e.ox=e.x-home.x;e.oy=e.y-home.y;out.push(e)}}}
return out}
// har 15 soniyada uzoqdagi bitta joyda maxluqlar qaytadan paydo bo'ladi
let respawnT=15;
function respawn(dt){if((respawnT-=dt)>0)return;respawnT=15;if(enemies.filter(e=>!e.boss&&!e.raid).length>=130)return;
const far=SPAWNS.filter(z=>{const q=at(z.c,z.r);return Math.hypot(q.x-hero.x,q.y-hero.y)>900});if(far.length)enemies.push(...spawnEnemies([far[Math.random()*far.length|0]]))}
// to'da markazi asta kezib yuradi
function updatePacks(dt){for(const p of new Set(enemies.map(e=>e.pack).filter(Boolean))){p.alert-=dt;
if((p.wait-=dt)<0){p.wait=1.5+Math.random()*3;const go=Math.random()<.7,t=Math.random()*6.28;p.vx=go?Math.cos(t)*30:0;p.vy=go?Math.sin(t)*30:0;
if(Math.hypot(p.x-p.hx,p.y-p.hy)>p.range){const d=Math.hypot(p.hx-p.x,p.hy-p.y);p.vx=(p.hx-p.x)/d*30;p.vy=(p.hy-p.y)/d*30}}
const x=p.x+p.vx*dt,y=p.y+p.vy*dt;if(canStand(x,y)){p.x=x;p.y=y}else p.wait=0}}
for(const[c,r,id,goods,col,say,shop]of[[8,105,10,'veg','#4d8a3a',"Dehqon",1],[13,105,21,'bread','#b8452f',"Novvoy: Shahar noni, issiqqina!"],[18,105,23,'fish','#3f6ea5',"Baliqfurush: Daryodan yangi keldi!"],[23,105,19,'pot','#b5702e',"Kulol: Eng mustahkam ko'za menda."],[8,108,27,'cloth','#7a4a8f',"Matochi: Ipak mato, ko'ring!"],[13,108,20,'fruit','#2f7a6a',"Mevafurush: Shirin olmalar!"],[18,108,13,'tool','#5a5f6e',"Temirchi: Asboblar tayyor."],[23,108,24,'meat','#8a2f3a',"Qassob: Yangi go'sht!"]]){const q=at(c,r);STALLS.push({...q,img:makeStall({g:goods,c:col})});FOLK.push({x:q.x,y:q.y-12,say,id,shop})}
const FARM=['cow','sheep','ram','pig','goat','hen','goose','piglet','rooster'];
for(let i=0;i<30;i++){const q=at(6+(i%10)*2.1,1.8+(i/10|0)*1.2),n=FARM[i%9];ANIMALS.push({...q,hx:q.x,hy:q.y,vx:0,vy:0,wait:Math.random()*3,n,k:['cow','sheep','ram','pig','goat'].includes(n)?.95:.75,say:'Ferma jonivori: ovoz chiqardi!'})}
const PEOPLE=[2,3,5,6,11,14,18,25,30,31,32,33,34,35,37,39,41,42,45,47,48],LINES=["Bugun bozor gavjum!","Gildiyada ish bor deyishadi.","Kutubxonaga borib ko'rdingizmi?","O'rmonda goblinlar kuchayib ketibdi.","Kuningiz xayrli bo'lsin!"];
const WALK=[[31,84],[30,89],[33,93],[29,97],[34,101],[10,89],[16,89],[46,89],[52,89],[10,101],[20,101],[40,101],[50,101],[26,93],[38,97],[12,104],[16,107],[21,104],[32,86],[55,101],[20,16],[40,16],[32,20],[15,25]].map(([c,r],i)=>({...at(c,r),id:PEOPLE[i%PEOPLE.length],say:LINES[i%5],vx:0,vy:0,wait:0}));
let clock=0;function updateWalk(dt){for(const p of WALK){if((p.wait-=dt)<0){p.wait=1+Math.random()*4;const d=[[1,0],[-1,0],[0,1],[0,-1],[0,0]][Math.random()*5|0];p.vx=d[0]*40;p.vy=d[1]*40}if(Math.hypot(hero.x-p.x,hero.y-p.y)<44)continue;const x=p.x+p.vx*dt,y=p.y+p.vy*dt;if((p.vx||p.vy)&&map[ROWS-1-Math.floor(y/S)]?.[Math.floor(x/S)]==1&&canStand(x,y)){p.x=x;p.y=y}else p.wait=0}}
// askarlar faqat ba'zan o'tadi: 90 soniyadan 35 soniya
function soldiers(){const t=clock%90;if(t>35)return[];const town=(clock/90|0)%2==0,[a,b]=town?[81,101]:[8,30];return[0,1,2].map(i=>({x:30*S+10,y:(ROWS-a-(b-a)*t/35)*S+i*56,id:i?38:36,say:"Askar: Yo'l bering, navbatchilikdamiz."}))}
const ITEMI=new Image();ITEMI.src='items.png';
const SN=['Goblin toshi','Chaqmoqtosh','Temir rudasi','Qontosh','Malaxit','Qorong\'i kristall','Tosh kubik','Totem tosh','Shilliq yadrosi','O\'rmon toshi','Olov toshi','Chaqin toshi','Zahar toshi','Muz toshi','Tuproq toshi','Soya toshi'],PRICE=[5,7,10,18,14,20,9,30,8,10,14,18,20,22,12,35];
const FOOD={Novvoy:['Non',8,20],Mevafurush:['Olma',5,10],Baliqfurush:['Baliq',10,25],Qassob:['Go\'sht',15,40]};
let bag={},drops=[],visited=new Set(),cert=null,qn=0,house=false,panelOpen=false,bagOpen=false;
const total=()=>Object.values(bag).reduce((a,b)=>a+b,0),rank=()=>['Bronza','Kumush','Oltin','Platina'][qn>=5?3:qn>=3?2:qn>=1?1:0];
const HSALE={x:38*S,y:(ROWS-83)*S};
const pn=document.createElement('div');document.body.appendChild(pn);
function closePanel(){panelOpen=false;pn.hidden=true}
function panel(html,acts={}){bagOpen=false;panelOpen=true;keys.clear();pn.style.cssText='position:fixed;inset:0;margin:auto;width:min(92vw,430px);height:max-content;max-height:90vh;overflow:auto;background:#f3e6c4;color:#2c1712;border:8px double #3b485e;padding:14px;font-size:14px;line-height:1.9;z-index:5';
pn.innerHTML=html+'<p><button style="color:#fff;padding:8px 16px" data-a="x">Yopish</button></p>';pn.hidden=false;
pn.onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a=='x'){panelOpen=false;pn.hidden=true}else{acts[a]?.();ui()}}}
const btn=(a,t)=>`<button style="color:#fff;padding:6px 10px;margin:2px" data-a="${a}">${t}</button>`;
let page=0;
function openBag(note=''){const acts={cert:showCert,pot:()=>{const why=potions<1?"Dori qolmadi":hp>=mx()?"Joningiz to'la":'';drink();openBag(why)},newg:confirmNew,prev:()=>{page--;openBag()},next:()=>{page++;openBag()},shut:()=>{panelOpen=false;pn.hidden=true}};
const icon=(it)=>it.k>34?'👖':`<span style="pointer-events:none;display:block;width:88%;aspect-ratio:1;background:url(gear.png) ${it.k%5*25}% ${(it.k/5|0)*100/6}%/500% 700%"></span>`;
const items=[['pot','🧪',potions,'Dori: ichish']];if(cert)items.push(['cert','📜','','Guvohnoma']);
for(const[k,n]of Object.entries(bag)){if(!n)continue;const f=Object.values(FOOD).find(f=>f[0]==k);
if(f){items.push([k,{Non:'🍞',Olma:'🍎',Baliq:'🐟'}[k]||'🍖',n,`${k}: yeyish`]);acts[k]=()=>{if(hp<mx()){hp=Math.min(mx(),hp+f[2]);bag[k]--;openBag()}else openBag("Joningiz to'la")}}
else{items.push(['s'+k,`<span style="pointer-events:none;display:block;width:80%;aspect-ratio:1;background:url(items.png) ${k*100/15}% 0/1600% 100%"></span>`,n,SN[k]]);acts['s'+k]=()=>{if(inside=='guild'&&cert){bag[k]--;gold+=PRICE[k];openBag(`${SN[k]} sotildi: +${PRICE[k]} oltin`)}else openBag(`${SN[k]}: gildiyada ${PRICE[k]} oltin`)}}}
gear.forEach((it,i)=>{const sl=it.k>34?7:it.k/5|0;itemDur(it);items.push(['on'+i,icon(it),`LV${it.lv} · ${it.dur}/${it.maxDur}`,`${SLOT[sl]} LV${it.lv}: kiyish · chidamlilik ${it.dur}/${it.maxDur}`]);acts['on'+i]=()=>{gear.splice(i,1);if(equip[sl])gear.push(equip[sl]);equip[sl]=it;openBag()}});
const pages=Math.max(1,Math.ceil(items.length/28));page=Math.max(0,Math.min(page,pages-1));
const cell=(a,x,y,w,h,W,inner,n,title)=>`<div data-a="${a}" title="${title}" style="position:absolute;left:${x/W*100}%;top:${y/4.52}%;width:${w/W*100}%;height:${h/4.52}%;display:flex;align-items:center;justify-content:center;font-size:7cqw;cursor:pointer">${inner}<b style="position:absolute;right:1px;bottom:0;font-size:3cqw;pointer-events:none">${n}</b></div>`;
const box2=(img,cells)=>`<div style="position:relative;flex:1 1 300px;container-type:inline-size;line-height:1"><img src="${img}" style="display:block;width:100%">${cells}</div>`;
let L='';for(const[sl,x,y]of[[0,159,115],[1,159,193],[7,159,270],[4,159,347],[5,402,135],[3,402,239],[2,250,388],[6,320,388]]){const it=equip[sl];if(it){itemDur(it);L+=cell('off'+sl,x,y,61,61,595,icon(it),`LV${it.lv} · ${it.dur}/${it.maxDur}`,`${SLOT[sl]}: yechish · chidamlilik ${it.dur}/${it.maxDur}`);acts['off'+sl]=()=>{gear.push(it);delete equip[sl];hp=Math.min(hp,mx());openBag()}}else if(sl==2||sl==6)L+=cell('',x,y,50,45,595,`<small style="font-size:2.4cqw">${SLOT[sl]}</small>`,'',SLOT[sl])}
L+=cell('',403,343,61,61,595,'🎒','',"Sumka");
L+=cell('',236,128,150,252,595,'<canvas id="me" width="60" height="88" style="width:100%;pointer-events:none;background:#e6d5ae;border-radius:8px"></canvas>','','Qahramon');
let R=cell('shut',549,20,32,30,596,'','','Yopish');items.slice(page*28,page*28+28).forEach(([a,ic,n,t],i)=>R+=cell(a,56+71.8*(i%7),100+76*(i/7|0),61,62,596,ic,n,t));
panel(`<div style="display:flex;flex-wrap:wrap;gap:4px">${box2('equip.png',L)}${box2('grid.png',R)}</div><div style="text-align:center">LV ${lv} (+${power()-lv}) Oltin: ${gold} ${pages>1?btn('prev','◀')+(page+1)+'/'+pages+btn('next','▶'):''}<br>${note}<br>${btn('newg',"Yangi o'yin")}</div>`,acts);bagOpen=true;{const m=pn.querySelector('#me')?.getContext('2d');if(m){m.imageSmoothingEnabled=false;m.drawImage(looks(H2,0),30,6,60,88,0,0,60,88)}}pn.style.width='min(96vw,900px)';pn.style.padding='4px';pn.lastElementChild.remove()}
function shop(n,cost,info,have,add,room){const acts={};let h=`<b>${n}</b>: ${cost} oltin, ${info}<br>Oltin: ${gold}. Sizda: ${have()} ta<br>`;
for(const k of[1,5,10]){h+=btn('b'+k,`${k} ta (${k*cost} oltin)`);acts['b'+k]=()=>{if(gold>=k*cost&&room()>=k){gold-=k*cost;add(k)}shop(n,cost,info,have,add,room)}}
panel(h,acts);for(const k of[1,5,10])if(gold<k*cost||room()<k){const e=pn.querySelector?.(`[data-a="b${k}"]`);if(e)e.style.opacity=.4}}
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const WARES={Temirchi:[['Po\'lat qilich',25,1,30,'#b8d0ff'],['Zumrad qilich',25,3,80,'#5fe07a'],['Olov qilichi',25,5,150,'#ff8a2a'],['Ametist qilich',25,8,260,'#c070ff'],['Oltin qilich',25,12,400,'#ffd040'],['Temir dubulg\'a',0,2,60],['Oltin dubulg\'a',3,6,200],['Temir qalqon',17,3,90]],
Matochi:[['Qizil plash',10,1,30],['Zumrad plash',11,4,110],['Shoh plashi',14,8,260],['Po\'lat sovut',9,2,70],['Qizil sovut',7,5,170],['Sehrgar sovuti',6,9,320],['Ko\'k shim',35,1,40],['Charm etik',21,2,50]]};
WARES['Sayyor savdogar']=WARES.Matochi;
const slotOf=k=>k>34?7:k/5|0;
function gearShop(who,note=''){const acts={},list=WARES[who];let h=`<b>${who}</b> • Oltin: ${gold}<br>`;
list.forEach(([n,k,l,cost,c],i)=>{const sl=slotOf(k),it={k,lv:l,...(c?{c}:{})},on=equip[sl]&&equip[sl].k==k&&equip[sl].lv==l&&equip[sl].c==c;
h+=`<div style="display:flex;align-items:center;gap:8px;border-top:1px solid #b99a55;padding:2px 0"><span style="width:14px;height:14px;border-radius:3px;border:1px solid #2c1712;background:${col(it,sl)}"></span><span style="flex:1">${n} <b>LV${l}</b></span>${on?'<b>Kiyilgan</b>':btn('w'+i,cost+' oltin')}</div>`;
acts['w'+i]=()=>{if(gold<cost)return gearShop(who,'Oltin yetmaydi.');gold-=cost;if(equip[sl])gear.push(equip[sl]);equip[sl]=itemDur(it);hp=Math.min(hp,mx());save();gearShop(who,n+' sotib olindi va kiyildi!')}});
panel(h+note,acts)}
function showCert(){const c=cert;panel(`<h3 style="text-align:center;margin:0">Gildiya guvohnomasi</h3><canvas id="por" width="104" height="148" style="float:right;width:78px;height:111px;border:3px solid #b99a55"></canvas>Ism: <b>${esc(c.name)}</b><br>Kasb: <b>${esc(c.job)}</b><br>Unvon: <b>${rank()}</b><br>Sana: ${c.date}<br>Shahar: Uyg'onish shahri<br>Imzo: <i>${esc(c.sign)}</i><br>Qayd raqami: #${c.no}<br>Bajarilgan vazifalar: ${qn}<br>Gildiya ustasi: <i>Arslonbek</i>`);$('por').getContext('2d').drawImage(idle,0,296,104,148,0,0,104,148)}
function guildDesk(){if(!cert){const i='style="width:100%;font:inherit;user-select:text;-webkit-user-select:text;padding:6px;box-sizing:border-box"';panel(`<h3 style="margin:0">Ro'yxatdan o'tish</h3>Ism<input id="fn" maxlength="24" ${i}>Kasb<select id="fj" ${i}><option>Jangchi</option><option>Kamonchi</option><option>Sehrgar</option></select>Imzo<input id="fs" maxlength="24" ${i}>`+btn('ok','Guvohnoma olish'),{ok:()=>{const name=$('fn').value.trim();if(!name)return $('fn').focus();cert={name,job:$('fj').value,sign:$('fs').value||name,date:new Date().toLocaleDateString('uz'),no:1000+Math.random()*9000|0};showCert()}});return}
const v=Object.entries(bag).reduce((a,[k,n])=>a+(PRICE[k]||0)*n,0),q=guild==null?'Vazifa olish (10 maxluq, 50 oltin)':slain-guild>=10?'Mukofotni olish':`Vazifa: ${slain-guild}/10`;
panel(`<b>Gildiya, ${esc(cert.name)} (${rank()})</b><br>`+btn('sell',`Toshlarni sotish: ${v} oltin`)+btn('bg','Xaltadan tanlab sotish (B)')+btn('q',q)+btn('cert','Guvohnoma'),{bg:()=>openBag(),cert:showCert,sell:()=>{for(const k in bag)if(PRICE[k]){gold+=PRICE[k]*bag[k];delete bag[k]}guildDesk()},q:()=>{if(guild==null){guild=slain;}else if(slain-guild>=10){gold+=50;qn++;guild=null}guildDesk()}})}
let gold=20,slain=0,guild=null;
let corpses=[],hero,enemies,elder=at(33.6,17.1),quest,hp,potions,kills,dialog,attackWait,hurtWait,slash,hurt;
const foe=(boss,p,type=boss?'boss':'gob')=>({boss,type,x:p.x,y:p.y,hp:boss?160:type=='slime'?4:11,max:boss?160:type=='slime'?4:11,atk:0,anim:Math.random(),left:false,stun:0,cool:0,flash:0});
function reset(){clock=0;WALK.push(...dead.splice(0));lastLv=1;page=0;showMap=false;drops=[];dg=null;lv=1;xp=0;gear=[];equip={};clears=Array(DUN.length).fill(0);bag={};drops=[];visited=new Set();cert=null;qn=0;house=false;gold=20;slain=0;guild=null;inside=false;orbs=[];magicWait=0;for(const a of[...ANIMALS])freeSpot(a);hero={...at(32,14.2),face:2,t:0,moving:false};quest=0;hp=mx();potions=3;kills=0;attackWait=hurtWait=hurt=0;slash=null;
enemies=spawnEnemies();corpses=[];
dialog=["Qayerdaman? Hech narsa eslolmayapman...","Qishloqdagi oqsoqol bilan gaplashib ko'ray."];ui()}
function ui(){lastLv=lv;setTimeout(()=>{if(guild!=null)$('goal').textContent=`Gildiya vazifasi: ${Math.min(10,slain-guild)}/10`+(slain-guild>=10?' (mukofotni oling)':'')});$('hp').textContent=`JON: ${hp} / ${mx()}`;$('lvl').textContent=`LV ${lv} • Maxluq: ${xp}/${needXP()} • Jihoz: chidamlilik`;$('xpfill').style.width=xp*100/Math.max(1,needXP())+'%';$('cPot').textContent=potions;$('cGold').textContent=gold;$('cGem').textContent=Object.entries(bag).reduce((t,[k,n])=>t+(PRICE[k]?n:0),0);$('fill').style.width=100*hp/mx()+'%';
$('goal').textContent=["Oqsoqol bilan gaplashing (hassali chol)",SPAWNS.length?`Goblinlarni yenging (${kills}/5)`:"Qishloqni aylanib chiqing","Oqsoqol oldiga qayting","Yo'l oxiridagi ajdarni yenging","G'alaba!"][quest];
const d=$('dlg');d.hidden=!dialog.length;if(dialog.length)d.textContent=dialog[0]+'  ▸'}
function next(){dialog.shift();ui()}
$('dlg').onclick=next;
function interact(){if(dialog.length)return next();
if(inside=='guild'){guildDesk();return}
if(inside=='lib'){if(Math.hypot(hero.x-572,hero.y-330)<100)dialog=["Kutubxonachi: Xush kelibsiz, sayyoh.","Kutubxonachi: Qadimgi kitoblarda xotirasini yo'qotgan jangchi va ajdar haqida yozilgan.","Kutubxonachi: Balki o'sha jangchi sensan?"];else if(hero.y<360)dialog=[["Kitob: Ajdar faqat jasur yurakdan cho'chiydi.","Kitob: Darvozani qadimgi quruvchilar goblinlardan himoya uchun qurgan.","Kitob: Shiliqlar yomg'irdan keyin ko'payadi."][Math.random()*3|0]];ui();return}
if(inside){if(hero.x<190&&hero.y<310){hp=mx();dialog=["Biroz dam oldingiz. Jon to'liq tiklandi."]}ui();return}if(Math.abs(hero.x-HSALE.x)<60&&Math.abs(hero.y-HSALE.y-16)<34&&!house){panel(`<b>Sotiladigan uy: 200 oltin</b><br>Sizda: ${gold}<br>`+btn('buy','Sotib olish'),{buy:()=>{if(gold>=200){gold-=200;house=true;panel('Uy endi sizniki! Eshigidan yuqoriga yurib kiring.')}}});return}
const near=p=>Math.hypot(hero.x-p.x,hero.y-p.y),f=[...WALK,...soldiers(),...FOLK,...DRIVERS,...ANIMALS].filter(p=>near(p)<(FOLK.includes(p)?72:60)).sort((a,b)=>near(a)-near(b))[0];if(f&&near(elder)>near(f)){const who=f.say.split(':')[0];if(WARES[who]){gearShop(who);return}const food=FOOD[f.say.split(':')[0]];if(food){const[n,cost,heal]=food;shop(n,cost,`jonga +${heal}`,()=>bag[n]||0,k=>bag[n]=(bag[n]||0)+k,()=>99-total());return}if(f.shop){shop('Dori',10,'jonga +40',()=>potions,k=>potions+=k,()=>99);return}dialog=[f.say];ui();return}if(Math.hypot(hero.x-elder.x,hero.y-elder.y)>90)return;
if(quest==0){quest=kills>=5?2:1;dialog=["Oqsoqol: Nihoyat uyg'onding! Seni o'rmondan topib oldik.",SPAWNS.length?"Oqsoqol: Goblinlar yo'limizni to'sdi. Ularni yenggin.":"Oqsoqol: Hozircha qishloq tinch. Aylanib, odamlar bilan tanish."]}
else if(quest==1)dialog=[SPAWNS.length?"Oqsoqol: Goblinlar hali ham atrofda. Ehtiyot bo'l.":"Oqsoqol: Hozircha qishloq tinch."];
else if(quest==2){quest=3;hp=mx();potions+=2;enemies.push(foe(true,at(32,54)));dialog=["Oqsoqol: Qoyil! Lekin qadimiy ajdar uyg'ondi...","Oqsoqol: Mana 2 ta dori. Uni faqat sen to'xtata olasan."]}
else if(quest==3)dialog=["Oqsoqol: Ajdar shimolda, yo'l oxirida."];
else dialog=["Oqsoqol: Sen bizni qutqarding. Xotirang esa... bu boshqa hikoya."];ui()}
const DIR=[[0,-1],[-1,0],[0,1],[1,0]];
function attack(){if(dialog.length)return next();if(attackWait>0||busy('ko')||busy('roll'))return;attackWait=.38;act('atk');const[fx,fy]=DIR[hero.face];
const zx=hero.x+fx*42,zy=hero.y-22+fy*42;if(hero.face==0)slash={x:zx,y:zy,t:.15};
const near=e=>Math.hypot(e.x-zx,e.y-(e.boss?40:20)-zy);
for(const e of enemies.filter(e=>near(e)<=(e.boss||e.big?78:48)).sort((a,b)=>near(a)-near(b)).slice(0,3)){
const p=e.boss?5:22;if(canStand(e.x+fx*p,e.y+fy*p)){e.x+=fx*p;e.y+=fy*p}hitFoe(e,1,fx,fy)}}
function drink(){if(potions>0&&hp<mx()){if(!busy('ko')&&!inside)act('heal');potions--;hp=Math.min(mx(),hp+40);ui()}}
const keys=new Set();
let showMap=false;
function press(k,rep){if(panelOpen)return;keys.add(k);if(rep)return;if(k=='KeyM')showMap=!showMap;if(k=='Escape')showMap=false;if(k=='KeyB'){openBag();return}if(showMap)return;if(k=='KeyE'||k=='Enter')interact();if(k=='KeyJ'||k=='Space')attack();if(k=='KeyQ')drink();if(k=='KeyL')magic();if(k=='KeyF')burst();if(k=='KeyR')roll();if(k=='KeyK'&&!dialog.length&&!busy())act('blk')}
addEventListener('keydown',e=>{if(panelOpen){const typing=/INPUT|SELECT/.test(e.target.tagName);if(e.code=='Escape')closePanel();else if(e.code=='KeyB'&&!typing&&!e.repeat){if(!bagOpen&&inside=='guild'&&cert)openBag();else closePanel()}return}if(e.code=='Space'||e.code.startsWith('Arrow'))e.preventDefault();press(e.code,e.repeat)});
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>keys.clear());
for(const b of document.querySelectorAll('button')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);press(b.dataset.k)};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.k)}
function update(dt){if(showMap||panelOpen)return;{const c=hero.x/S|0,r=ROWS-1-(hero.y/S|0);if(!inside)for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)visited.add(((c>>2)+i)+','+((r>>2)+j))}
for(const d of drops)if(!inside&&Math.hypot(d.x-hero.x,d.y-hero.y)<34&&total()<99){bag[d.i]=(bag[d.i]||0)+1;d.got=1;ui()}drops=drops.filter(d=>!d.got);
const d=(a,b)=>keys.has(a)||keys.has(b)?1:0;let x=d('KeyD','ArrowRight')-d('KeyA','ArrowLeft'),y=d('KeyS','ArrowDown')-d('KeyW','ArrowUp');
if(dialog.length)x=y=0;magicWait-=dt;
if(hero.act){const a=hero.act;a.t+=dt;if(a.name=='blk'){if(!keys.has('KeyK'))hero.act=null}else if(a.t>(LEN[a.name]||.8)&&a.name!='ko')hero.act=null;
if(a.name=='mag'&&!a.shot){const d=heldFace();if(d!==null){a.face=d;hero.face=d}}if(a.name=='mag'&&!a.shot&&a.t>.3){a.shot=true;const[fx,fy]=DIR[a.face??hero.face];orbs.push({x:hero.x+fx*30,y:hero.y-32+fy*30,vx:fx*380,vy:fy*380,t:0})}}
if(busy('roll')){const[fx,fy]=DIR[hero.act.face],v=300*dt;if(canStand(hero.x+fx*v,hero.y))hero.x+=fx*v;if(canStand(hero.x,hero.y+fy*v))hero.y+=fy*v;x=y=0}
if(busy('ko')||busy('blk')||busy('mag')||busy('burst')||busy('atk'))x=y=0;
for(const o of orbs){o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(dg&&!dunStand(o.x,o.y+32))o.t=9;const e=enemies.find(e=>Math.hypot(e.x-o.x,e.y-(e.boss?45:30)-o.y)<(e.boss?70:34));if(e){hitFoe(e,3);o.t=9}}orbs=orbs.filter(o=>o.t<.9);hero.moving=!!(x||y);if(slash&&(slash.t-=dt)<0)slash=null;hurt-=dt;
if(hero.moving){const run=keys.has('ShiftLeft')||keys.has('ShiftRight'),v=(run?215:125)*dt/Math.hypot(x,y);
if(canStand(hero.x+x*v,hero.y))hero.x+=x*v;if(canStand(hero.x,hero.y+y*v))hero.y+=y*v;hero.face=(x<0?1:x>0?3:y<0?0:2);hero.t+=dt*(run?14:9)}else hero.t=0;
hero.idle=hero.moving?0:(hero.idle||0)+dt;
for(const f of corpses)f.t+=dt;corpses=corpses.filter(f=>f.t<(f.type=='slime'?.6:1.2));
if(!inside&&y<0&&Math.abs(hero.x-DOOR.x)<24&&hero.y>=DOOR.y&&hero.y<DOOR.y+12){back={x:DOOR.x,y:DOOR.y+22};inside='home';orbs=[];slash=null;Object.assign(hero,{x:336,y:452,face:0});return}
if(!inside&&y<0&&Math.abs(hero.x-LIB.x)<30&&hero.y>=LIB.y&&hero.y<LIB.y+14){back={x:LIB.x,y:LIB.y+24};inside='lib';orbs=[];slash=null;Object.assign(hero,{x:336,y:452,face:0});return}
for(const[d,to,ok]of[[GUILD,'guild',1],[HSALE,'home',house]])if(ok&&!inside&&y<0&&Math.abs(hero.x-d.x)<30&&hero.y>=d.y&&hero.y<d.y+14){back={x:d.x,y:d.y+24};inside=to;orbs=[];slash=null;Object.assign(hero,{x:336,y:452,face:0});return}
if(inside&&y>0&&hero.y>=512){inside=false;Object.assign(hero,back,{face:2});return}
if(dialog.length)return;attackWait-=dt;clock+=dt;if(inside){hurtWait-=dt;return}hurtWait-=dt;
bossAI(dt);if(dg){const i=hero.x/S|0,j=hero.y/S|0;for(let a=-6;a<=6;a++)for(let b=-6;b<=6;b++)dg.seen.add(i+a+(j+b)*DW)}
if(!dg){updateAnimals(dt);updateWalk(dt);updatePacks(dt);respawn(dt);raidAI(dt);dunEnter()}else if(hero.y>DH*S-30)leave();
for(const e of enemies){if(e.hunt)continue;e.stun-=dt;e.cool-=dt;e.flash-=dt;e.anim+=dt;e.moving=false;if(e.stun>0)continue;const dx=hero.x-e.x,dy=hero.y-e.y,n=Math.hypot(dx,dy),sl=e.type=='slime',reach=e.boss?55:e.big?72:sl?34:38;
const sight=e.boss?320:sl?170:230;if(n<sight&&e.pack)e.pack.alert=2;
if(Math.abs(dx)>4&&(n<sight||e.pack?.alert>0))e.left=dx<0;
if(busy('ko'))continue;
if(e.atk>0){e.atk-=dt;if(e.atk<.3&&!e.dealt){e.dealt=true;if(n<reach+14&&hurtWait<=0)damage(e.dmg||(e.boss?32:sl?9:19))}continue}
if(!sees(e,hero)){}else if(n<reach){if(e.cool<=0){e.atk=.6;e.dealt=false;e.cool=e.boss||e.big?.8:e.type=='gob'?.85:1.1}}
else if(n<sight||(e.pack&&e.pack.alert>0&&n<sight*1.6)){const v=(e.boss?80:sl?52:e.big?92:98)*(e.enraged?1.35:1)*dt/n;if(canStand(e.x+dx*v,e.y))e.x+=dx*v;if(canStand(e.x,e.y+dy*v))e.y+=dy*v;e.moving=true;if(e.pack){e.pack.x=e.x-e.ox;e.pack.y=e.y-e.oy}}
else if(e.pack){const tx=e.pack.x+e.ox-e.x,ty=e.pack.y+e.oy-e.y,d=Math.hypot(tx,ty);if(d>4){const v=Math.min(d,(sl?30:36)*dt)/d;if(canStand(e.x+tx*v,e.y))e.x+=tx*v;if(canStand(e.x,e.y+ty*v))e.y+=ty*v;e.moving=true;if(Math.abs(tx)>4)e.left=tx<0}}}
if(hp<=0&&!busy('ko'))act('ko');
if(busy('ko')&&hero.act.t>LEN.ko){hero.act=null;lv=Math.max(1,lv-1);xp=0;hp=mx();potions=Math.max(potions,3);if(dg)leave();Object.assign(hero,at(32,14.2));for(const e of enemies)if(e.boss){e.hp=e.max;e.enraged=false;e.slam=0;Object.assign(e,at(32,54))}dialog=[`Siz yiqildingiz... 1 LV yo'qotdingiz. Hozirgi daraja: ${lv}.`];ui()}}
function box(c,x,y,w,h){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
function sprite(art,col,x,y,px,white){const w=art[0].length;art.forEach((l,j)=>[...l].forEach((ch,i)=>{if(col[ch])box(white?'#fff':col[ch],x-w*px/2+i*px,y-(art.length-j)*px,px,px)}))}
const GOB=["g..........g","gg.gggggg.gg",".gggggggggg.","..grggggrg..","..gggggggg..","...gkkkkg...","..nnnnnnnn..",".gnnnnnnnng.","...nnnnnn...","...gg..gg...","..ggg..ggg.."];
const DRA=["r..............r","rr....rrrr....rr","rrr..ryrryr..rrr","rrrr.rrrrrr.rrrr","rrrrrrryyrrrrrrr","rr.rrryyyyrrr.rr","r...rryyyyrr...r","....rryyyyrr....","....rrr..rrr....","...kkk....kkk..."];
const OLD=["...wwww...","..wwwwww..","..wsssswl.","..skssksl.","..wwwwwwl.","...wwww.l.","..pppppsl.",".ppppppp.l.",".pppppppp.",".pppppppp.","..nn..nn.."];
const COL={g:'#3faa4a',r:'#d8362f',y:'#f4c93a',n:'#7a5030',k:'#111',w:'#eef',s:'#ffcc9e',p:'#8a3db5',l:'#f4c93a'};
const H2=new Image();H2.src='hero2.png';
function h2(row,f,flip){g.save();g.translate(Math.round(hero.x),Math.round(hero.y));if(flip)g.scale(-1,1);g.drawImage(looks(H2,0),f*120,row*92,120,92,-69,-101,138,106);g.restore()}
function drawHero(){const ar=equip[6],sh=equip[3];
if(ar){g.strokeStyle=col(ar,6);g.lineWidth=3;g.beginPath();g.ellipse(hero.x,hero.y-2,24+Math.sin(performance.now()/250)*3,9,0,0,7);g.stroke()}
if(sh&&hero.face==0)drawShield(sh);heroBody();if(sh&&hero.face!=0&&!busy('ko')&&!busy('roll'))drawShield(sh)}
function drawShield(it){const x=hero.x+(hero.face==3?-20:hero.face==1?20:19),y=hero.y-36,poly=(c,k)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-10*k,y-11*k);g.lineTo(x+10*k,y-11*k);g.lineTo(x+9*k,y+4*k);g.lineTo(x,y+13*k);g.lineTo(x-9*k,y+4*k);g.fill()};poly('#2a1a1c',1.2);poly('#d9b45b',1);poly(col(it,3),.72)}
function heroBody(){
  const moving=hero.moving, face=hero.face;
  const sprinting=moving&&(keys.has('ShiftLeft')||keys.has('ShiftRight'));
  const sheet=moving?(sprinting?sprintImg:img):idle;
  const frames=5;
  const frame=moving?(Math.floor(hero.t)%frames):(Math.floor((hero.idle||0)*4)%frames);
  box('#0003',hero.x-18,hero.y-4,36,8);
  if(sheet.complete&&sheet.width){
    g.drawImage(sheet,frame*104,face*148,104,148,Math.round(hero.x-31),Math.round(hero.y-85),62,89);
  }
  // Jihozlangan kiyimlar yangi qahramon sprite'i ustida ko'rinadi.
  const helmet=equip[0], armor=equip[1], gloves=equip[4], pants=equip[7];
  if(armor){g.fillStyle=col(armor,1);g.strokeStyle='#3b2b20';g.lineWidth=1.5;g.beginPath();g.moveTo(hero.x-12,hero.y-65);g.lineTo(hero.x+12,hero.y-65);g.lineTo(hero.x+15,hero.y-43);g.lineTo(hero.x+9,hero.y-35);g.lineTo(hero.x-9,hero.y-35);g.lineTo(hero.x-15,hero.y-43);g.closePath();g.fill();g.stroke();}
  if(helmet){g.fillStyle=col(helmet,0);g.strokeStyle='#3b2b20';g.lineWidth=1.5;g.beginPath();g.arc(hero.x,hero.y-72,12,Math.PI,Math.PI*2);g.lineTo(hero.x+12,hero.y-68);g.lineTo(hero.x-12,hero.y-68);g.closePath();g.fill();g.stroke();}
  if(gloves){g.fillStyle=col(gloves,4);g.fillRect(hero.x-18,hero.y-49,6,8);g.fillRect(hero.x+12,hero.y-49,6,8);}
  if(pants){g.fillStyle=col(pants,7);g.fillRect(hero.x-10,hero.y-35,8,18);g.fillRect(hero.x+2,hero.y-35,8,18);}
  // Jihozlangan qurol qahramon qo'lida ko'rinadi.
  const w=equip[5];
  if(w&&!busy('ko')&&!busy('roll')){
    const side=face===1?-1:1, x=hero.x+side*20, y=hero.y-43;
    g.save();g.translate(x,y);g.scale(side,1);g.lineCap='round';
    if(w.k>=10&&w.k<20){
      g.strokeStyle='#5a351b';g.lineWidth=3;g.beginPath();g.arc(0,0,13,-1.05,1.05);g.stroke();
      g.strokeStyle='#d8b77a';g.lineWidth=2;g.beginPath();g.moveTo(0,-12);g.lineTo(0,12);g.stroke();
      g.strokeStyle='#eee2bf';g.lineWidth=1;g.beginPath();g.moveTo(0,-12);g.lineTo(0,12);g.stroke();
    }else{
      const metal=w.k>=35?'#b7d8ee':w.k>=30?'#d9b65b':'#c8cdd4';
      g.strokeStyle='#54351f';g.lineWidth=5;g.beginPath();g.moveTo(0,8);g.lineTo(0,-20);g.stroke();
      g.strokeStyle=metal;g.lineWidth=3;g.beginPath();g.moveTo(0,-29);g.lineTo(0,5);g.stroke();
      g.fillStyle=metal;g.beginPath();g.moveTo(-4,-23);g.lineTo(0,-34);g.lineTo(4,-23);g.closePath();g.fill();
      g.strokeStyle='#e3bd62';g.lineWidth=3;g.beginPath();g.moveTo(-7,1);g.lineTo(7,1);g.stroke();
    }
    g.restore();
  }
}
let toast={t:0,s:''};const say=s=>toast={t:performance.now()+2500,s};
const MINI=canvas(COLS,ROWS,x=>{for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){x.fillStyle=['#7d9547','#dcb482','#3d7f96','#355e2c','#7d9547','#8d8a86','#8a5232','#c23b30'][map[r][c]];x.fillRect(c,ROWS-1-r,1,1)}});
const mm=$('mm'),mg=mm.getContext('2d'),hour=()=>(12+clock/20)%24;
// soat: [soat, qizil, yashil, ko'k, quyuqlik]
const SKY=[[0,12,18,62,.66],[4.5,16,24,72,.62],[6,255,140,90,.26],[8,255,225,170,0],[16,255,200,110,0],[17.5,255,120,30,.27],[19,150,50,100,.38],[20.5,14,22,72,.6],[24,12,18,62,.66]];
function sky(){const h=hour(),i=SKY.findIndex(k=>k[0]>h),a=SKY[i-1],b=SKY[i],t=(h-a[0])/(b[0]-a[0]);return a.slice(1).map((v,n)=>v+(b[n+1]-v)*t)}
const phase=()=>{const h=hour();return h<5||h>=20.5?['TUN','🌙']:h<8?['TONG','🌅']:h<17?['KUN','☀️']:h<18.5?['KUN BOTISHI','🌇']:['OQSHOM','🌆']};
const DARK=canvas(2,2,()=>{});
function drawSky(cx,cy,W,H){const[r,gr,b,a]=sky();if(a<.01)return;if(DARK.width!=W||DARK.height!=H){DARK.width=W;DARK.height=H}const x=DARK.getContext('2d');x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.fillStyle=`rgba(${r|0},${gr|0},${b|0},${a})`;x.fillRect(0,0,W,H);
if(a>.34){x.globalCompositeOperation='destination-out';const lamp=(px,py,rad,p)=>{px-=cx;py-=cy;if(px<-rad||py<-rad||px>W+rad||py>H+rad)return;const q=x.createRadialGradient(px,py,4,px,py,rad);q.addColorStop(0,`rgba(0,0,0,${p})`);q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(px-rad,py-rad,rad*2,rad*2)};
lamp(hero.x,hero.y-30,170,.85);for(const t of STALLS)lamp(t.x,t.y-60,120,.8);for(const h of[...HOUSES,...TOWN])lamp(h.x,h.y-50,110,.6);for(const d of[LIB,GUILD])lamp(d.x,d.y-80,200,.65);for(const o of orbs)lamp(o.x,o.y,90,.8)}
g.drawImage(DARK,cx,cy)}
function drawRing(){const N=34,k=200/N,hx=hero.x/S,hy=hero.y/S,X=x=>(x-hx)*k+100,Y=y=>(y-hy)*k+100;mg.imageSmoothingEnabled=false;mg.clearRect(0,0,200,200);mg.drawImage(MINI,hx-N/2,hy-N/2,N,N,0,0,200,200);
const near=p=>Math.abs(p.x/S-hx)<N/2+3&&Math.abs(p.y/S-hy)<N/2+3;
for(const h of[...HOUSES,...TOWN,LIB,GUILD])if(near(h)){const x=X(h.x/S),y=Y(h.y/S);mg.fillStyle='#ead9b4';mg.fillRect(x-11,y-14,22,14);mg.fillStyle='#b0442f';mg.beginPath();mg.moveTo(x-15,y-13);mg.lineTo(x,y-27);mg.lineTo(x+15,y-13);mg.fill();mg.fillStyle='#5a3320';mg.fillRect(x-3,y-9,6,9)}
for(const e of enemies)if(near(e)){mg.fillStyle='#ff3b30';mg.beginPath();mg.arc(X(e.x/S),Y(e.y/S),e.boss?9:5,0,7);mg.fill()}
mg.textAlign='center';mg.lineWidth=4;mg.strokeStyle='#3a2212';const txt=(t,x,y,c,f)=>{mg.font='bold '+f+'px system-ui';mg.strokeText(t,x,y);mg.fillStyle=c;mg.fillText(t,x,y)};
const q=quest==1||quest==3?null:elder;if(q){const x=Math.max(30,Math.min(170,X(q.x/S))),y=Math.max(40,Math.min(175,Y(q.y/S)));txt('!',x,y,'#ffd84a',30)}
txt('★',100,108,'#ffd84a',28);txt('Siz',100,128,'#fff',18)}
function drawDunRing(){const k=200/DW;mg.clearRect(0,0,200,200);mg.fillStyle='#14111b';mg.fillRect(0,0,200,200);mg.save();mg.translate(100,100);mg.scale(.8,.8);mg.translate(-100,-100);
for(const n of dg.seen){const i=((n%DW)+DW)%DW,j=Math.floor(n/DW);if(j<0||j>=DH)continue;mg.fillStyle=dunTile(i,j)?'#4d4a5c':'#b9b4c8';mg.fillRect(i*k,j*k,k+1,k+1)}
const dot=(x,y,c,r)=>{mg.fillStyle=c;mg.beginPath();mg.arc(x/S*k,y/S*k,r,0,7);mg.fill()};for(const e of enemies)if(e.big)dot(e.x,e.y,'#ff3b30',8);dot(hero.x,hero.y,'#ffd84a',7);mg.restore()}
function drawOverlay(W,H,z){document.body.classList.toggle('noring',!!inside);if(dg)drawDunRing();else if(!inside)drawRing();const[pn0,pi]=phase(),t=`${pn0} • ${String(hour()|0).padStart(2,'0')}:${String((hour()%1*6|0)*10).padStart(2,'0')} ${pi}`;if($('clock').textContent!=t)$('clock').textContent=t
if(toast.t>performance.now()){g.font='bold 15px monospace';g.textAlign='center';const w=g.measureText(toast.s).width+20,y=Math.ceil(H*.7);box('#000c',W/2-w/2,y,w,28);g.fillStyle='#ffd84a';g.fillText(toast.s,W/2,y+19);g.textAlign='left'}}
function confirmNew(){panel("<b>Yangi o'yin boshlansinmi?</b><br>Hozirgi level, xalta va oltin o'chadi.<br>"+btn('yes',"Ha, boshidan"),{yes:()=>{closePanel();reset();save()}})}
function drawMap(W,H){const k=Math.min((W-20)/COLS,(H-40)/ROWS),ox=(W-COLS*k)/2,oy=(H-ROWS*k)/2;box('#000c',0,0,W,H);
for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)box(['#7d9547','#dcb482','#3d7f96','#355e2c','#7d9547','#8d8a86','#8a5232','#c23b30'][map[r][c]],ox+c*k,oy+(ROWS-1-r)*k,Math.ceil(k),Math.ceil(k));
const m=(p,col,w,h)=>box(col,ox+p.x/S*k-w*k/2,oy+p.y/S*k-h*k,w*k,h*k);for(const h of[...HOUSES,...TOWN])m(h,'#b0442f',4,2);m(LIB,'#3b485e',8,4);m(FOUNT,'#6fd0ff',3,2);m(dg?dg.back:back&&inside?back:hero,'#fff',2,2);
g.fillStyle='#fff';g.font='bold 14px monospace';g.textAlign='center';for(const[t,r]of[['Qishloq',20],["Yirtqichlar o'rmoni",66],['Shahar',96]])g.fillText(t,W/2,oy+(ROWS-r)*k);g.fillText('M: yopish',W/2,oy+ROWS*k+16);g.textAlign='left'}
function foeItem(e){return[e.y,()=>{const sl=e.type=='slime';
if(e.boss)sprite(DRA,COL,e.x,e.y,8,e.flash>0);else if(e.type[0]=='m'){const f=e.atk>0?Math.min(4,(.6-e.atk)*8|0):e.moving?(e.anim*5|0)%2:0,k=e.big?1.4:1.1;g.save();g.translate(e.x,e.y);if(e.left)g.scale(-1,1);g.globalAlpha=e.flash>0?.6:1;g.drawImage(MOB,f*170,e.type.slice(1)*110,170,110,-85*k,-108*k,170*k,110*k);g.restore()}else{box('#0003',e.x-18,e.y-4,36,8);const k=Math.min(5,(.6-e.atk)*10|0);
const name=e.stun>0&&e.flash>-.1?(sl?'spop0':'ghurt0'):e.atk>0?(sl?'satk':'gatk')+k:(sl?'sbounce':'gwalk')+(e.moving||sl?(e.anim*8|0)%6:0);
spr(name,e.x,e.y,1,e.left)}
const bw=e.boss?100:36,top=e.y-(e.big?150:e.boss?92:sl?56:80);if(e.boss){g.fillStyle='#ffe08a';g.font='bold 12px monospace';g.textAlign='center';g.fillText('BOSS LV '+(e.bossLv||50),e.x,top-8);g.textAlign='left'}box('#000a',e.x-bw/2,top,bw,5);box('#e5484d',e.x-bw/2,top,bw*e.hp/e.max,5)}];}
function draw(){scene();document.body.classList.toggle('map',showMap);if(!showMap){const z=cv.clientWidth/cv.width||1;drawOverlay(cv.width,cv.height,z)}}
function scene(){const h0=Math.max(innerHeight,1),z=Math.min(1,Math.max(.7,Math.min(innerWidth,h0)/600)),W=Math.ceil(innerWidth/z),H=Math.ceil(h0/z);
if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}g.imageSmoothingEnabled=false;box('#1d2a1a',0,0,W,H);
const cl=(v,v2,max)=>max<v2?(max-v2)/2:Math.min(Math.max(v-v2/2,0),max-v2);
if(showMap)return drawMap(W,H);
if(dg)return drawDun(W,H,cl);
if(inside)return drawRoom(W,H,cl);
const cx=Math.round(cl(hero.x,W,COLS*S)),cy=Math.round(cl(hero.y,H,ROWS*S));g.save();g.translate(-cx,-cy);
const c0=Math.max(0,Math.floor(cx/S)),c1=Math.min(COLS-1,Math.floor((cx+W)/S)),r0=Math.max(0,Math.floor(cy/S)),r1=Math.min(ROWS-1,Math.floor((cy+H)/S)+1);
const list=[];
const sx=Math.max(cx,0),sy=Math.max(cy,0),sw=Math.min(W,COLS*S-sx),sh=Math.min(H,ROWS*S-sy);g.drawImage(GROUND,sx*2/3,sy*2/3,sw*2/3,sh*2/3,sx,sy,sw,sh);
for(let j=r0;j<=Math.min(ROWS-1,r1+3);j++)for(let c=Math.max(0,c0-1);c<=Math.min(COLS-1,c1+1);c++){const r=ROWS-1-j,t=map[r][c],x=c*S,y=j*S;
if(t==2&&j>=r0&&c>=c0&&c<=c1)box('#ffffff55',x+8+(performance.now()/300+c+r|0)%3*8,y+22,12,3);
// daraxt ortida qolgan qahramon ko'rinib turadi
if(t==3){const bx=x+S/2,by=y+S,behind=hero.y<by&&hero.y>by-174&&Math.abs(hero.x-bx)<72;list.push([by,()=>{g.globalAlpha=behind?.45:1;drawTree(c,r,bx-72,by-168);g.globalAlpha=1}])}
if(false){const roof=map[r-1][c]==4;list.push([roof?y+1:y+S,()=>{box(roof?'#9e382b':'#d4b887',x,y,S,S);if(roof){for(let k=10;k<S;k+=12)box('#7d2a20',x,y+k,S,3)}else{box('#593820',x+17,y+20,14,28);box('#8a6a4a',x,y,S,4)}}])}}
const bob=p=>(performance.now()/600+p.x|0)%2*2,stand=(id,p)=>{box('#0003',p.x-20,p.y-4,40,8);g.drawImage(npc,id%10*100,(id/10|0)*100,100,100,Math.round(p.x-43),Math.round(p.y-83+bob(p)),86,86)};
for(const p of FOLK)list.push([p.y,()=>p.id===null?spr(p.n,p.x,p.y,.9):stand(p.id,p)]);
for(const p of[...WALK,...soldiers()])list.push([p.y,()=>stand(p.id,p)]);
for(let j=r0;j<=r1;j++)for(let c=c0;c<=c1;c++)if(map[ROWS-1-j][c]==6)list.push([j*S+36,()=>{const a=c*S,b=j*S;box('#2a1a1c',a,b+14,48,9);box('#b07c46',a,b+16,48,5);box('#2a1a1c',a+18,b+3,12,36);box('#8a5232',a+21,b+6,6,30)}]);
list.push([(ROWS-5)*S,()=>{box('#2c1712',14.5*S,(ROWS-6)*S-4,3*S,22);g.fillStyle='#ffe9b0';g.font='bold 16px monospace';g.fillText('FERMA',15.4*S,(ROWS-6)*S+12)}]);
list.push([HSALE.y+1,()=>{g.fillStyle=house?'#8f8':'#ffd84a';g.font='bold 13px monospace';g.textAlign='center';g.fillText(house?'SIZNING UYINGIZ':'SOTILADI',HSALE.x,HSALE.y-100);g.textAlign='left'}]);
list.push([GUILD.y,()=>g.drawImage(GIMG,GUILD.x-204,GUILD.y-330)]);
for(const t of STALLS)list.push([t.y,()=>{box('#0003',t.x-76,t.y-6,152,10);g.drawImage(t.img,t.x-78,t.y-132)}]);
list.push([elder.y,()=>{stand(0,elder);if(quest==0||quest==2){g.fillStyle='#ffd84a';g.font='bold 24px monospace';g.fillText("!",elder.x-6,elder.y-82)}}]);
for(const e of enemies)list.push(foeItem(e));
// yengilgan dushmanlar animatsiyasi
for(const f of corpses)list.push([f.y,()=>f.type=='slime'?spr('spop'+Math.min(5,f.t*10|0),f.x,f.y,1,f.left):spr('ghurt'+Math.min(4,f.t*5|0),f.x,f.y,1,f.left)]);
for(const a of ANIMALS)list.push([a.y,()=>{box('#0003',a.x-16*a.k,a.y-3,32*a.k,6);spr(a.n,a.x,a.y,a.k,a.flip)}]);
for(const d of DRIVERS)list.push([d.y,()=>{box('#0003',d.x-20,d.y-4,40,8);spr(d.n,d.x,d.y,.9)}]);
for(const c of CARTS)list.push([c.y,()=>{box('#0003',c.x-55,c.y-6,110,10);spr(c.n,c.x,c.y,.85)}]);
list.push([hero.y,drawHero]);
for(const h of HOUSES){const behind=hero.y<h.y-60&&hero.y>h.y-240&&Math.abs(hero.x-h.x)<100;list.push([h.y,()=>{g.globalAlpha=behind?.45:1;g.drawImage(h.img,h.x-96,h.y-200);g.globalAlpha=1}])}
// devor va darvoza
const stone=(x,y,w,h)=>{box('#2a1a1c',x,y,w,h);box('#8d8a86',x,y+3,w,h-6);for(let j=6;j<h-9;j+=15){box('#6d6a6c',x,y+j+11,w,3);for(let i=(j/15%2)*12+6;i<w-3;i+=24)box('#6d6a6c',x+i,y+j,3,11)}box('#b9b5ad',x,y+3,w,4)};
for(const WR of[32,80]){const wy=(ROWS-WR)*S;
for(let c=c0;c<=c1;c++)if(map[WR][c]==5)list.push([wy,()=>{stone(c*S,wy-60,S,60);for(const i of[3,27]){box('#2a1a1c',c*S+i,wy-72,18,15);box('#a5a19a',c*S+i+3,wy-69,12,12)}}]);
const gx=31*S,open=Math.abs(hero.x-32*S)<120&&Math.abs(hero.y-wy)<140;
list.push([wy+1,()=>{for(const x of[gx-48,gx+96]){stone(x,wy-114,48,114);box('#2a1a1c',x-6,wy-132,60,21);box('#b0442f',x-3,wy-129,54,15);box('#2a1a1c',x+18,wy-84,12,24)}
const w=open?12:48;for(const x of[gx,gx+96-w]){box('#2a1a1c',x,wy-66,w,66);box('#8a5232',x+3,wy-63,w-6,60);box('#5d5a60',x,wy-50,w,6);box('#5d5a60',x,wy-20,w,6)}
if(!open)box('#f4d24a',gx+45,wy-38,6,9);g.globalAlpha=open?.5:1;stone(gx,wy-102,96,36);g.globalAlpha=1}]);
}
for(const h of TOWN)list.push([h.y,()=>{g.globalAlpha=hero.y<h.y-70&&hero.y>h.y-270&&Math.abs(hero.x-h.x)<100?.45:1;g.drawImage(h.img,h.x-96,h.y-276);g.globalAlpha=1}]);
list.push([LIB.y,()=>g.drawImage(LIBIMG,LIB.x-204,LIB.y-330)]);
list.push([FOUNT.y,()=>{const{x,y}=FOUNT,t=performance.now()/200|0;disc(g,'#8d8a86',x,y-24,66,6);disc(g,'#4d93a8',x,y-24,54,6);box('#b9b5ad',x-9,y-96,18,72);box('#8d8a86',x-24,y-72,48,9);for(let i=-1;i<2;i+=2)box('#dff6ff',x+i*(15+t%3*6),y-90+t%3*15,6,9)}]);
for(const d of drops)list.push([d.y,()=>{disc(g,'#fff6a055',d.x,d.y-14,18,3);g.drawImage(ITEMI,d.i*70,0,70,70,d.x-18,d.y-34,36,36)}]);
for(let j=r0;j<=r1;j++)for(let c=c0;c<=c1;c++)if(map[ROWS-1-j][c]==7)list.push([(j+1)*S,()=>stone(c*S,j*S-18,S,66)]);
for(const p of others)list.push([p.y,()=>{if(idle.width)g.drawImage(idle,0,p.face*148,104,148,p.x-31,p.y-80,62,88);g.fillStyle='#fff';g.font='bold 12px monospace';g.textAlign='center';g.fillText(p.name,p.x,p.y-84);g.textAlign='left'}]);
for(const[c,r]of DUN){const q=at(c+.5,r);list.push([q.y-20,()=>{box('#26232f',q.x-40,q.y-70,80,86);box('#6d6a7c',q.x-34,q.y-64,68,12);box('#0b0910',q.x-24,q.y-46,48,62);g.fillStyle='#ffd84a';g.font='bold 13px monospace';g.textAlign='center';g.fillText('ZINDON',q.x,q.y-76);g.textAlign='left'}])}
for(const o of orbs)list.push([o.y+32,()=>{disc(g,'#3fa9f555',o.x,o.y,18,3);disc(g,'#6fd0ff',o.x,o.y,12,3);disc(g,'#eafaff',o.x,o.y,6,3)}]);
list.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
for(const e of enemies)if(e.slam>0)slamRing(e);drawSky(cx,cy,W,H);
if(slash&&slash.t>0){g.fillStyle='#fff8';g.beginPath();g.arc(slash.x,slash.y,24,0,7);g.fill()}g.restore()}
let last=0;function loop(t){const dt=Math.min((t-last)/1000,.05);last=t;update(dt);draw();requestAnimationFrame(loop)}
let others=[],ws=null,uid=Math.random().toString(36).slice(2),cleared=[];
const snap=()=>{const h=dg?dg.back:inside&&back?back:hero;return{t:Date.now(),uid,x:h.x,y:h.y,quest,hp,potions,kills,gold,slain,guild,bag,cert,qn,house,lv,xp,gear,equip,clears,clock,raid:(dg?dg.enemies:enemies).find(e=>e.raid)?.type.slice(1)??dg?.raid}};
function restore(d){({uid,quest,hp,potions,kills,gold,slain,guild,bag,cert,qn,house}=d);bag=bag||{};inside=false;Object.assign(hero,{x:d.x,y:d.y});freeSpot(hero);dg=null;clock=d.clock||0;lv=d.lv||1;xp=d.xp||0;gear=d.gear||[];equip=d.equip||{};clears=d.clears||clears;while(clears.length<DUN.length)clears.push(0);gear.forEach(itemDur);Object.values(equip).forEach(itemDur);hp=d.hp>0?Math.min(d.hp,mx()):mx();enemies=spawnEnemies();if(quest==3)enemies.push(foe(true,at(32,54)));if(d.raid!=null)startRaid(+d.raid);dialog=[];ui()}
function save(){const d=JSON.stringify(snap());try{localStorage.setItem('rpg',d)}catch{}window.webkit?.messageHandlers?.save?.postMessage(d);return d}
function online(){if(!window.SERVER_WS&&location.port!='8080')return;ws=new WebSocket(window.SERVER_WS||'ws://'+location.host);let ready=false,timer;
ws.onopen=()=>ws.send(JSON.stringify({hello:snap().uid,t:last0}));
ws.onmessage=e=>{const m=JSON.parse(e.data);if('save'in m){if(!synced&&m.save&&m.save.t>last0)restore(m.save);synced=true;ready=true;timer=setInterval(()=>ws.send(JSON.stringify({x:hero.x,y:hero.y,face:hero.face,name:cert?.name||'Sayyoh',hide:!!(inside||dg),save:snap()})),200)}else others=m.players};
ws.onclose=()=>{clearInterval(timer);others=[];setTimeout(online,5000)}}
let last0=0,synced=false;
function start(){reset();let d=null;try{d=JSON.parse(window.SAVE||localStorage.getItem('rpg'))}catch{}if(d){try{restore(d);last0=d.t}catch(e){console.warn(e);reset()}}setInterval(save,3000);addEventListener('pagehide',save);online();requestAnimationFrame(loop)}
start();
