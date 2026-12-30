import sharp from 'sharp'
let s='',seed=71
const rand=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
function box(x,y,w,h,c){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#'+c+'"/>'}
const ink='243c39',snow='fffdf0',green='31705a'
function draw(x,y,rows,pal){rows.forEach((r,i)=>[...r].forEach((k,j)=>pal[k]&&box(x+j,y+i,1,1,pal[k])))}
const save=async(w,h,path)=>{await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+s+'</svg>')).resize(w*5,h*5,{kernel:'nearest'}).png().toFile(path);s=''}
box(0,0,200,100,'bce5ef')
for(let [x,y] of [[2,20],[30,10],[151,14],[120,30],[65,24]]){
for(let i=0;i<8;i++)box(x+i*5,y+Math.abs(4-i)*2,8,11-Math.abs(4-i)*2,snow)}
for(let k=0;k<3;k++)for(let x=0;x<200;x+=2){
let y=Math.floor(38+14*k+9*Math.sin(x*.059+k*3)+4*Math.cos(x*.14)+rand(3))
box(x,y,2,100,['92c7c9','68ac99','449176'][k])}
function pine(x,y,h){
box(x-1,y-h,2,h,ink)
for(let i=0;i<h-3;i++){let w=Math.floor(i*.17+i%7*.48);box(x-w,y-h+i,2*w+1,1,ink);box(x-w,y-h+i,w+1,1,green)}}
for(let i=0;i<35;i++)pine(rand(200),75,10+rand(19))
for(let x=0;x<200;x++)box(x,Math.floor(71+4*Math.cos(x/21)),1,40,'9aca60')
for(let i=0;i<470;i++)box(rand(200),76+rand(24),rand(4)+1,1,['6fb153','c7df73'][rand(2)])
for(let i=0;i<22;i++)box(98+Math.round(Math.sin(i/5)*6)-i,78+i,9+i,1,'f9d78a')
box(70,52,63,29,ink);box(72,52,59,26,'e6a25e');box(73,54,31,24,'ffda8c')
box(117,29,7,15,ink);box(118,30,5,12,'bb6650')
for(let i=0;i<3;i++)box(119+i*4,22-i*5,5+i,4,snow)
for(let i=0;i<26;i++){box(87-i,32+i,30+2*i,2,ink);if(i>1&&i<24)box(89-i,32+i,26+2*i,1,i%5?'de5940':'ae4236')}
for(let i=0;i<23;i++){box(87-i,34+i,3+i*2,3,ink);if(i>3)box(89-i,34+i,2*i-1,1,'ffd18a')}
box(68,57,41,3,'ffd18a')
for(let [x,y] of [[85,46],[75,63],[110,63],[120,63]]){box(x,y,8,10,ink);box(x+1,y+1,6,7,'ffef9b');box(x+4,y,1,9,ink);box(x,y+4,8,1,ink)}
box(92,61,11,18,ink);box(94,63,7,15,'9b4936');box(95,70,2,2,'ffe991')
for(let x of [29,43,54,149,161,186])pine(x,85+rand(8),32+rand(30))
for(let i=0;i<42;i++){let x=rand(200),y=84+rand(16);if(x>76&&x<120)continue;box(x,y,1,3,green);box(x-1,y,3,1,i%2?snow:'ffbd34');box(x,y-1,1,2,snow)}
for(let x of [68,77,142])draw(x,14+x%9,['x...x','.x.x.','..x..'],{x:ink})
await save(200,100,'src/assets/cabin.png')
for(let k=0;k<2;k++){
box(0,0,64,48,k?'ffe0d0':'a8dfec')
if(k){box(11,13,42,26,'833f3c');box(12,14,40,24,'ffad84')
for(let i=0;i<19;i++){box(13+i,14+i,38-2*i,1,'fff8df');box(13+i,14+i,1,1,'c76b57');box(50-i,14+i,1,1,'c76b57')}
draw(27,21,['.xxx..xxx.','xxxxxxxxxx','xxxxxxxxxx','.xxxxxxxx.','..xxxxxx..','...xxxx...','....xx....'],{x:'eb4744'})
}else{for(let i=0;i<22;i++)box(rand(64),rand(48),2,2,'eafeff')
draw(0,0,[],{})
for(let i=0;i<16;i++){let d=Math.floor(Math.abs(i-7.5)*1.4);box(20+d,16+i,28-d*2,1,'f57135');box(28+Math.floor(d/3),16+i,4,1,snow);box(13,16+i,10-d,1,'ff913c')}
box(39,21,3,3,ink);box(35,16,4,2,'ff913c')}
await save(64,48,k?'public/mail.png':'public/fish.png')}
draw(0,0,['....xxxxxx....','....x....x....','.....x..x.....','.....x..x.....','.....x..x.....','....x....x....','...x......x...','..xggg..gggx..','..xggggggggx..','.xggwgggggggx.','xgggggggwggggx','xggggggggggggx','.xxxxxxxxxxxx.'],{x:ink,g:'56ce89',w:snow})
await save(14,14,'public/logo.png')
