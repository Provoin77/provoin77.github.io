// Coordinates are in a 600 × 300 viewport. Static surfaces are cached per camera.
const orange = '#ff773c';
const metal = ['#1d2027','#555c66','#acb2b9','#494e55','#11141a','#24272b'];
let c;
const rect = (x,y,w,h,fill) => { c.fillStyle=fill; c.fillRect(x,y,w,h); };
function grad(x,y,w,h,colors) {
  const gradient=c.createLinearGradient(x,y,x+w,y+h);
  colors.forEach((v,i)=>gradient.addColorStop(i/(colors.length-1),v));
  return gradient;
}
function line(points,color,width=1,fill) {
  c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  if(fill){c.closePath();c.fillStyle=fill;c.fill();}
  if(color){c.strokeStyle=color;c.lineWidth=width;c.stroke();}
}
function circle(x,y,r,fill,stroke,width=1) {
  c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
  if(fill){c.fillStyle=fill;c.fill();}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}
}
function label(x,y,str,bg=orange,fg='#101214') {
  c.font='bold 14px Consolas, monospace';
  rect(x,y-20,c.measureText(str).width+14,21,bg);
  c.fillStyle=fg;c.fillText(str,x+7,y-5);
}
function box(x,y,w,h,text,color=orange) {
  c.strokeStyle=color;c.lineWidth=1.4;c.strokeRect(x,y,w,h);
  label(x-1,y,text,color);
}
function grid() {
  rect(0,0,600,300,grad(0,0,0,300,['#191b20','#30343b','#101115']));
  for(let x=0;x<600;x+=30)rect(x,0,1,300,'#ffffff0b');
  for(let y=0;y<300;y+=30)rect(0,y,600,1,'#ffffff0b');
}
function table() {
  c.translate(300,152);
  c.transform(1,-.36,.79,.60,0,0);
}
function rollers() {
  c.save();
  table();
  rect(-600,-215,1200,430,'#0d0e10');
  for(const y of [-240,193]){
    rect(-600,y,1200,47,grad(0,y,0,47,metal));
    rect(-600,y+15,1200,21,'#191a1d');
  }
  for(let i=-560;i<=560;i+=40) {
    rect(i,-202,28,400,grad(i,0,28,0,metal));
    for(const y of [-211,184]){
      rect(i-3,y,34,32,grad(i-3,y,34,5,['#101216','#595d60','#28292d','#101216']));
      rect(i-3,y,34,1,'#83868a');
      circle(i+14,y+16,6,'#16171a','#686b70',2);
    }
    for (let j=0;j<20;j++)rect(i+2+(j*13%25),-170+(j*67%350),.7,30,'#0002');
  }
  c.restore();
}
function billets(t) {
  for(let i=-1;i<=1;i++) {
    const y=i*112-30;
    const x=42+39*Math.sin(.82*t+i*1.6);
    c.save();table();
    c.shadowColor='#ff4b03';c.shadowBlur=55;
    rect(x-590,y,590,60,'#ff4400');
    c.shadowBlur=0;
    line([x-590,y+60,x,y+60,x-15,y+79,x-605,y+79],null,0,grad(0,y+60,0,19,['#ffe06d','#ff6713','#d22a02','#741808']));
    rect(x-590,y,590,60,grad(0,y,0,60,['#ff5a0d','#ffba43','#ffda64','#ffb433','#fff096']));
    for(let n=0;n<100;n++)rect(x-(n*113%590),y+(n*n*17%59),-n%24,1.3,'#b52e0530');
    rect(x-590,y,590,60,grad(x-520,0,520,0,['#671200','#d82c0066','#ff730000']));
    const tip=c.getTransform().transformPoint({x,y});
    c.restore();
    const tx=tip.x/2,ty=tip.y/2;
    line([tx,ty,tx+47.4,ty+36,tx+47.4,ty+52.8,tx,ty+16.8],'#ffbc52',1,
      grad(tx,ty,0,50,['#ff8420','#ff5213','#ce2d05']));
    box(tx-18,ty-12,80,78,'ID '+(43+i),'#ff9156');
  }
  for(let i=0;i<34;i++){
    const a=(i*.277+t*.53)%1;
    rect(130+(i*113)%320+a*28,208-i*43%125-60*a,1.6,2.4,'rgba(255,172,66,'+(1-a)+')');
  }
}
function sheet(t) {
  c.save();table();c.translate(Math.sin(t*.66)*17-12,10);
  c.shadowColor='#000';c.shadowBlur=32;
  rect(-166,-97,332,200,'#121315');
  c.shadowBlur=0;
  rect(-166,-99,332,198,grad(-166,-99,332,130,['#373d47','#7f8994','#b1bcc5','#7c858e','#34383e']));
  for(let i=0;i<190;i++)rect(-163+(i*97%245),-96+i*.99,34+(i*11%52),.8,'#ffffff0e');
  c.strokeStyle=orange;c.lineWidth=2;c.strokeRect(-166,-99,332,198);
  const sx=158*Math.sin(t*1.5);
  rect(sx-26,-98,26,196,grad(sx-26,0,26,0,['#fff0','#fff6']));
  rect(sx,-98,2,196,'white');
  line([-166,-109,-166,-148,-166,-136,166,-136,166,-148,166,-109],orange,2);
  line([178,-99,215,-99,204,-99,204,99,215,99,178,99],orange,2);
  for(const x of [-166,166])for(const y of [-99,99]){
    rect(x-4,y-5,8,10,orange);rect(x-2,y-2.5,4,5,'#fff');
  }
  const pos=(x,y)=>c.getTransform().transformPoint({x,y});
  const l=pos(0,-136),w=pos(204,0);
  c.restore();
  label(l.x/2-39,l.y/2+9,'6 000 мм');
  label(w.x/2-39,w.y/2+9,'1 700 мм');
}
function road(){
  for(let i=0;i<7;i++){
    rect(i*94,0,7,203,'#191b21');
    line([i*94,120,i*94+94,30,i*94+94,120,i*94,30],'#202227',5);
  }
  rect(0,193,600,107,grad(0,193,0,107,['#14171a','#393c41','#161719']));
  rect(62,222,476,13,grad(0,222,0,13,metal));
  for(let i=70;i<529;i+=30)line([i,225,i+12,232],'#ee8738',5);
  for(let i=10;i<600;i+=76)rect(i,262,44,3,'#ffffff38');
}
function wheel(x,y,r,a) {
  c.save();c.translate(x,y);c.rotate(a);
  circle(0,0,r,'#0d0f11','#55595d',2);
  for(let j=0;j<24;j++){
    c.rotate(Math.PI/12);rect(-1,-r+1,2,r*.18,'#25272a');
  }
  circle(0,0,r*.72,grad(-r,0,2*r,0,metal),'#878789',1.5);
  circle(0,0,r*.51,'#272b31','#111316',2);
  circle(0,0,r*.31,'#64676a','#929697');
  for(let j=0;j<8;j++){
    c.rotate(Math.PI/4);circle(r*.42,0,r*.058,'#b8b8b7');
  }
  c.restore();
}
function truck(t){
  const shift=Math.sin(.7*t)*56;
  c.save();c.translate(shift,0);
  rect(119,176,359,27,grad(0,176,0,27,metal));
  rect(106,99,265,80,grad(0,99,0,80,['#8d9297','#535962','#373b41']));
  for(let x=110;x<368;x+=15)rect(x,103,10,71,grad(x,103,10,0,['#272b30','#686d72','#909498']));
  rect(104,96,269,6,'#a8adb2');rect(104,176,269,4,orange);
  line([384,189,384,100,446,100,468,144,477,152,477,193],null,0,grad(0,100,0,96,['#ffb56e','#eb6027','#ae340f']));
  line([406,113,446,113,461,145,406,145],'#15181a',2,grad(406,113,50,33,['#26303a','#65727e','#0f1012']));
  rect(394,111,4,60,'#6c2c19');rect(409,154,12,4,'#191919');
  rect(461,173,16,5,'#fff6bb');rect(457,189,26,9,'#a4a4a4');
  for(const x of [154,201,323,426])wheel(x,200,22,shift/22);
  box(94,83,400,146,'truck 0.98');
  c.restore();
}
function rail(){
  rect(0,222,600,78,'#141619');
  for(let i=-40;i<650;i+=54)rect(i,237,42,60,grad(i,237,42,0,['#1a1b1d','#43454a','#282828']));
  rect(0,230,600,27,grad(0,230,0,27,metal));
}
function cart(t) {
  const shift=36*Math.sin(t*.85);
  c.save();c.translate(shift,0);
  rect(63,121,474,57,grad(0,121,0,57,metal));
  rect(69,50,462,92,grad(0,50,0,93,['#848486','#363b40','#202429','#55595f']));
  for(let x=76;x<535;x+=55){
    rect(x,48,10,100,grad(x,48,10,0,metal));
    for(const y of [62,130])circle(x+5,y,3,'#bbb');
  }
  rect(58,44,484,9,'#626568');rect(58,146,484,6,'#72757a');
  rect(265,73,71,35,'#171819');c.fillStyle='#d9dbdc';c.font='bold 26px Consolas';c.fillText('174',279,99);
  box(263,71,75,39,'OCR');
  for (const x of [168,432]){
    const a=shift/49+t;
    wheel(x,180,49,a);
    box(x-56,124,112,112,'wheel');
    for(let i=0;i<8;i++){
      const p=a+i*Math.PI/4;
      const at=q=>[x+34*Math.cos(q),180+34*Math.sin(q)];
      line([...at(p-.42),...at(p)],orange,2);
      circle(...at(p),2.6,'#fff');
    }
  }
  c.restore();
}
function workshop(){
  rect(0,0,600,300,grad(0,0,0,300,['#1e2025','#565b62','#181b20']));
  for(let x=-15;x<600;x+=84){
    rect(x,0,13,219,grad(x,0,13,0,metal));
    rect(x+15,86,67,103,'#181b21');
    for(let i=0;i<4;i++) rect(x+17+i*16,89,14,97,grad(0,89,0,97,['#383d47','#808c93','#373d44']));
    for(let y=93;y<173;y+=26) rect(x+15,y,67,3,'#21262c');
    line([x,8,x+42,42,x+84,8],'#8b8b8b',3);
  }
  rect(0,42,600,16,grad(0,42,0,16,['#ffab50','#c34e18','#5c240e']));
  rect(0,202,600,98,grad(0,202,0,98,['#15161b','#49494c','#15171a']));
  for(let i=0;i<15;i++)line([300,200,i*62-160,300],'#181a1d66',1);
  // Open trailer and cab, viewed from the loading side.
  rect(56,240,488,12,'#14161a');
  for(const x of [98,180,422,463,504])wheel(x,236,20,0);
  rect(68,199,473,18,grad(0,199,0,18,metal));
  rect(195,216,321,5,'#cfa770');
  line([53,225,53,179,73,137,156,137,166,153,166,225],null,0,grad(0,135,0,90,['#ffc166','#fd7c2d','#ae360f']));
  line([61,178,77,145,111,145,111,178],'#14171a',3,'#212935');
  rect(119,145,30,34,'#1d242f');
  rect(118,186,12,4,'#272326');rect(50,209,18,7,'#fff2c2');
  rect(50,221,24,9,'#75797f');rect(153,144,3,72,'#b65120');
  for(let i=0;i<8;i++)rect(71,139+i*4,7,2,'#fb9142');
}
const ease = t => { const x=Math.min(1,Math.max(0,t)); return x*x*(3-2*x); };
function loading(t){
  const phase=(t+2.25)%8;
  const x=344+390*(1-ease(phase/1.6)+ease((phase-6.55)/1.45));
  const drop=ease((phase-1.6)/2);
  const y=95+58*(drop-ease((phase-4.25)/1.8));
  const cargoY=118+58*drop;
  const cargoX=phase>4 ? 344 : x;
  const released=ease((phase-3.85)/.55);
  const count=Math.floor(5*ease((phase-1.35)/2));
  if(phase<7.95){
    c.save();
    c.globalAlpha=1-ease((phase-6.5)/1.3);
    for(let i=0;i<5;i++){
      const cy=cargoY+i*4.6;
      rect(cargoX-119,cy,238,4.6,grad(cargoX-119,cy,238,0,['#747980','#e0e0df','#656e7a','#adb5be','#626875']));
      rect(cargoX-119,cy+3,238,1.6,'#16191d');
      if(i<count){
        rect(cargoX-120,cy,21,2.4,'#90ffc1');
        circle(cargoX-119,cy,2.2,'#abffbb');
      }
    }
    if(phase>1.3){
      c.strokeStyle='#9bf5b2';
      c.lineWidth=1.6;
      c.strokeRect(cargoX-126,cargoY-5,38,31);
      line([cargoX-126,cargoY-5,cargoX-144,cargoY-25,cargoX-144,cargoY-36],'#9bf5b2',1.6);
      label(cargoX-174,cargoY-36,'кромки','#9bf5b2');
    }
    c.restore();
  }
  rect(x-48,22,96,39,grad(0,22,0,39,['#ff9b4e','#cd4d14','#e37f32']));
  for(let i=0;i<4;i++)rect(x-34+i*19,28,12,22,'#363338');
  for(const dx of [-60,60]){
    for(const offset of [-3,3])line([x+dx*.5+offset,60,x+dx+offset,y],'#17191b',2.5);
    const arm=x+dx*1.35;
    line([arm,y+5,arm+dx*.13,y+20,arm+dx*.36,y+22-11*released],'#eb952b',4);
  }
  rect(x-95,y,190,14,grad(0,y,0,14,['#ffdc7f','#ef992c','#986026']));
  for(let i=-85;i<90;i+=16) line([x+i,y+2,x+i-5,y+11],'#342519',4);
  label(160,283,'Загружено: '+(phase>=3.6?5:0)+' шт.','#121418','#fff');
  label(325,283,'Кромки: '+count,'#9bf5b2');
}
function avenue(){
  rect(0,0,600,300,grad(0,0,0,300,['#1b202c','#55515a','#292c32']));
  for(let x=-15;x<600;x+=86){
    const y=15+(x+15)%47;
    rect(x,y,82,150,'#252933');
    for(let j=0;j<4;j++)for(let k=0;k<4;k++)rect(x+7+j*19,y+9+k*22,11,15,(j+k+x)%4===0?'#ab7653':'#414752');
  }
  rect(0,152,600,148,'#35363b');
  for(const y of [162,177,279])rect(0,y,600,3,'#929397');
  for(let x=0;x<600;x+=88)rect(x,193,49,3,'#d7d4cb');
  rect(0,46,600,2,'#151921');
}
function tram(t){
  // Follow the tram while parked cars pass through the camera's field of view.
  const tramX=105+30*Math.sin(t*.58);
  const cam=tramX+275;
  const travel=t*73;
  const first=Math.floor(travel/150);
  for(let i=first-1;i<=first+4;i++){
    const x=19+i*150-travel;
    rect(x,261,123,3,'#c2c2c277');
    line([x,244,x+7,230,x+26,225,x+40,207,x+80,207,x+98,226,x+113,231,x+115,247,x,247],null,0,i%3===2?'#e79252':'#a2acbc');
    line([x+35,225,x+46,211,x+77,211,x+90,225],null,0,'#1f2835');
    rect(x+60,210,3,17,'#abaeb6');
    for(const dx of [22,92])wheel(x+dx,246,11,0);
    const target=x+56;
    if(Math.abs(cam-target)<114){
      line([cam,134,target-62,201,target+64,201],null,0,'#ff934537');
      box(target-63,201,126,60,'ID '+String(i+1).padStart(2,'0'),'#ffa35d');
    }
  }
  const x=tramX;
  line([x+92,79,x+117,60,x+93,48,x+61,48],'#bfc4cb',4);
  for(const dx of [35,58,224,247])wheel(x+dx,153,12,t*6);
  line([x,145,x,90,x+8,78,x+268,78,x+288,126,x+288,151,x+3,151],null,0,grad(0,78,0,73,['#e2e4e6','#818893','#c1c5cb','#db5e25','#fa8338']));
  for(let i=0;i<10;i++){
    rect(x+8+i*26,87,22,i%4===0?58:33,'#161e28');
    rect(x+10+i*26,90,18,24,grad(0,90,0,24,['#465569','#242c38']));
  }
  line([x+268,89,x+283,126,x+268,126],null,0,'#19212b');
  circle(cam,134,5,'#fff',orange,3);
  rect(0,289,600,2,'#939ca7');
  circle(travel%600,290,5,orange);
}
function imprints(){
  for(const y of [63,188]){
    rect(54,y,492,70,grad(54,y,470,70,['#262b31','#656d76','#8a939c','#474f57','#262b31']));
    for(let i=0;i<65;i++)rect(57+i*93%360,y+i,127,1,'#ffffff0d');
    for(const dx of [69,530])circle(dx,y+35,6,'#23252b','#bbb');
    c.font='bold 46px Consolas, monospace';c.fillStyle='#272c34';c.fillText('77K 24 1985',160,y+50);
    c.fillStyle='#d5dadb';c.fillText('77K 24 1985',159,y+49);
    for(let j=0;j<(y===63?50:165);j++)rect(160+(j*73)%293,y+13+(j*17)%37,3+j%19,2+j%3,'#41474c99');
  }
}
function identify(t){
  const pct=(.53+t*.22)%1;
  for(const y of [68,193]){
    c.strokeStyle=orange;c.lineWidth=2;c.strokeRect(134,y,342,59);
    const sx=136+337*Math.min(1,pct*1.5);
    rect(sx-20,y,20,58,grad(sx-20,0,20,0,['#ff843100','#ff843179']));
    rect(sx,y,2,59,'#ffb881');
    for(let j=0;j<7;j++){
      const x=167+j*44;
      if(x<sx){
        circle(x,y+15+(j*13)%31,3,'#ffd3ab');
        if(y===68)line([x,y+15+(j*13)%31,x,y+140+(j*13)%31],'#ffb77180',1.5);
      }
    }
  }
  label(226,169,pct>.67?'Совпадение':'Сравнение','#15171c',orange);
}
const cache = [];
const backgrounds=[rollers,rollers,road,rail,workshop,avenue,imprints];
const animations=[billets,sheet,truck,cart,loading,tram,identify];
export function render(canvas,t) {
  const id=Number(canvas.dataset.id);
  if(!cache[id]){
    const bg=document.createElement('canvas');
    bg.width=1200;bg.height=600;
    c=bg.getContext('2d');c.scale(2,2);
    grid();backgrounds[id]();
    cache[id]=bg;
  }
  c=canvas.getContext('2d');
  c.setTransform(2,0,0,2,0,0);
  c.drawImage(cache[id],0,0,600,300);
  animations[id](t);
  const shade=c.createRadialGradient(300,145,100,300,145,340);
  shade.addColorStop(0,'#090a0d00');shade.addColorStop(1,'#08090cbd');
  rect(0,0,600,300,shade);
  label(19,40,id<5?'  CAM_0'+(id+1):'  LAB_0'+(id-4),'#0c0d10de','#e0e0e0');
  circle(30,32,3.2,orange);
}
