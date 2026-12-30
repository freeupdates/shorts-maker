// Original animated backgrounds. Every frame is a pure function of time t. k = seconds since the last scene change.
const W=1080,H=1920,TAU=Math.PI*2,{sin,cos,floor,ceil,abs,min,max,PI}=Math;
const R=i=>{const x=sin(i*127.1+311.7)*43758.5453;return x-floor(x)},cl=(x,a=0,b=1)=>max(a,min(b,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)},mix=(a,b,u)=>a+(b-a)*u,mod=(a,b)=>((a%b)+b)%b;
const vgrad=(c,y0,y1,...s)=>{const g=c.createLinearGradient(0,y0,0,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g};
const rad=(c,x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
const poly=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}};
const line=(c,p,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke()};
const circ=(c,x,y,r,f)=>{c.beginPath();c.arc(x,y,max(0,r),0,TAU);c.fillStyle=f;c.fill()};
// limb from p: angles measured from straight down, + = forward (right)
const limb=(p,a1,l1,a2,l2)=>{const k=[p[0]+sin(a1)*l1,p[1]+cos(a1)*l1];return[p,k,[k[0]+sin(a2)*l2,k[1]+cos(a2)*l2]]};
const BG={
gaming(c,t,k){
 const HZ=1010,F=560,CH=1.6,V=11,GAP=10,PZ=2.3,D=V*t+20;
 c.fillStyle=vgrad(c,0,HZ,[0,'#05031a'],[.6,'#1d0b4d'],[1,'#b0188f']);c.fillRect(0,0,W,HZ);
 for(let i=0;i<90;i++)circ(c,R(i)*W,R(i+200)*HZ*.9,1+R(i+9)*2.5,`rgba(255,255,255,${.3+.6*abs(sin(t*2+i))})`);
 rad(c,540,HZ-60,620,'rgba(255,90,190,.55)');
 c.save();c.beginPath();c.rect(0,0,W,HZ);c.clip();circ(c,540,HZ-70,270,vgrad(c,HZ-340,HZ,[0,'#ffe45c'],[1,'#ff2f92']));
 for(let i=0;i<7;i++){c.fillStyle='#8a1580';c.fillRect(250,HZ-150+i*24+mod(t*14,24),580,3+i*1.8)}c.restore();
 c.fillStyle=vgrad(c,HZ,H,[0,'#3b0a5e'],[1,'#07031c']);c.fillRect(0,HZ,W,H-HZ);
 const P=(x,y,z)=>[540+x*F/z,HZ+(CH-y)*F/z],lane=i=>(floor(R(i*3.7)*3)-1)*1.35;
 const px=d=>{const r=ceil(d/GAP),u=d/GAP-(r-1);return mix(lane(r-1),lane(r),sm((u-.2)/.55))};
 for(let i=0;i<34;i++){const z=i*1.5+1-mod(D,1.5);if(z<.5)continue;const a=cl(1-z/45);line(c,[P(-30,0,z),P(30,0,z)],max(1,6/z),`rgba(255,70,220,${a*.7})`)}
 for(let x=-22;x<=22;x+=1.35*1.0)line(c,[P(x+.675,0,50),P(x+.675,0,.6)],2,'rgba(90,120,255,.35)');
 [-2.05,2.05].forEach(x=>line(c,[P(x,0,60),P(x,0,.7)],9,'#7CFF6B'));
 const box=(x,y,z,w,h,d,f,s,tp,ed)=>{const z2=z+d;if(z<.45)return;const a=P(x-w/2,y,z),b=P(x+w/2,y+h,z),A=P(x-w/2,y,z2),B=P(x+w/2,y+h,z2);
  if(x-w/2>0)poly(c,[[a[0],a[1]],[A[0],A[1]],[A[0],B[1]],[a[0],b[1]]],s);if(x+w/2<0)poly(c,[[b[0],a[1]],[B[0],A[1]],[B[0],B[1]],[b[0],b[1]]],s);
  if(y+h<CH)poly(c,[[a[0],b[1]],[b[0],b[1]],[B[0],B[1]],[A[0],B[1]]],tp);
  c.fillStyle=f;c.fillRect(a[0],b[1],b[0]-a[0],a[1]-b[1]);c.strokeStyle=ed;c.lineWidth=max(1.5,7/z);c.strokeRect(a[0],b[1],b[0]-a[0],a[1]-b[1])};
 const items=[];
 for(let i=floor(D/4)-1;i<D/4+13;i++)for(const s of[-1,1]){const z=i*4-D+PZ,q=i*2+(s>0);items.push([z,()=>{const h=1.5+R(q)*4.2;box(s*(4.6+R(q+7)*2),0,z,1.9,h,2,'#12093a','#1f1060','#2b1780',R(q+3)>.5?'#28d7ff':'#ff4fd8')}])}
 for(let r=ceil((D-3)/GAP);r<D/GAP+5;r++){const z=r*GAP-D+PZ,L=lane(r);[-1.35,0,1.35].forEach((x,j)=>{if(abs(x-L)<.1||R(r*5+j)<.22)return;items.push([z,()=>{c.globalAlpha=cl((z-.7)/1.1);box(x,0,z,1.05,.85,.8,'#ff2f5e','#a3123a','#ff7d97','#ffd1da');c.globalAlpha=1}])})}
 for(let i=ceil(D/1.25);i<D/1.25+28;i++){const w=i*1.25,z=w-D+PZ;if(mod(w,GAP)<1.2)continue;items.push([z,()=>{const p=P(px(w),.45,z),r=105/z;circ(c,p[0],p[1],r*1.7,'rgba(255,220,60,.22)');c.fillStyle='#ffd93b';c.beginPath();c.ellipse(p[0],p[1],r*(.25+.75*abs(cos(t*5+i))),r,0,0,TAU);c.fill();c.strokeStyle='#fff6c2';c.lineWidth=r*.16;c.stroke()}])}
 items.push([PZ,()=>{const x=px(D),v=(px(D+.4)-px(D-.4)),p=P(x,.3+.05*sin(t*7),PZ);c.save();c.translate(p[0],p[1]);c.rotate(v*.42);
  rad(c,0,70,190,'rgba(60,240,255,.5)');[-62,62].forEach(e=>{const f=130+45*sin(t*50+e);poly(c,[[e-22,30],[e+22,30],[e,30+f]],'#36e8ff');poly(c,[[e-10,30],[e+10,30],[e,30+f*.6]],'#fff')});
  poly(c,[[0,-95],[155,45],[70,30],[0,52],[-70,30],[-155,45]],'#e9f0ff');poly(c,[[0,-95],[155,45],[70,30],[0,52]],'#9fb2e8');poly(c,[[0,-55],[26,12],[0,26],[-26,12]],'#7CFF6B');c.restore()}]);
 items.sort((a,b)=>b[0]-a[0]).forEach(i=>i[1]());
 for(let n=0;n<4;n++){const i=floor(D/1.25)-n,w=i*1.25,age=(D-w)/V;if(mod(w,GAP)<1.2||age>.4)continue;const p=P(px(w),.45,PZ),u=age/.4;c.globalAlpha=1-u;c.font='900 54px Inter Display';c.fillStyle='#fff27a';c.fillText('+100',p[0]>650?p[0]-260:p[0]+120,p[1]-60-u*150);for(let j=0;j<7;j++)circ(c,p[0]+cos(j*.9+i)*u*210,p[1]+sin(j*.9+i)*u*210,9*(1-u),'#ffe45c');c.globalAlpha=1}
},
music(c,t,k){
 const b=t*2.1,beat=Math.exp(-mod(b,1)*4),cols=['#ff5ca8','#7a3bff','#28d7ff','#ffcf3b'];
 c.fillStyle=vgrad(c,0,H,[0,'#0b0420'],[.6,'#3a0d5c'],[1,'#0a0318']);c.fillRect(0,0,W,H);
 rad(c,540,1180,850,`rgba(255,70,170,${.35+.4*beat})`);
 const N=22;for(let i=0;i<N;i++){const e=.25+.75*abs(sin(t*3.1+i*.9)*sin(t*1.7+i*2.3)),h=(90+380*e*(.55+.45*beat)),x=30+i*(1020/N),n=floor(h/30);for(let j=0;j<n;j++){c.fillStyle=`hsl(${325-j*9-i*3},100%,${58+j}%)`;c.fillRect(x,1400-j*30,36,22)}}
 c.globalCompositeOperation='lighter';
 for(let i=0;i<8;i++){const x=70+i*134,a=sin(t*1.5+i*.8+(floor(b/4)%2)*1.6)*.5,L=1900,s=.075,g=c.createRadialGradient(x,150,0,x,150,L);g.addColorStop(0,cols[(i+floor(b/2))%4]+'cc');g.addColorStop(1,'transparent');c.globalAlpha=.35+.45*beat;poly(c,[[x,150],[x+sin(a-s)*L,150+cos(a-s)*L],[x+sin(a+s)*L,150+cos(a+s)*L]],g)}
 c.globalAlpha=1;c.globalCompositeOperation='source-over';
 // DJ
 const y=1240-beat*16,dk='#0a0418',rim='#ff8fd0',wave=mod(floor(b/8),2);
 const body=(col,w)=>{line(c,[[540,y+30],[540,y+150]],100+w,col);line(c,limb([590,y+20],wave?2.6+.25*sin(b*PI):.9,95,wave?2.9+.3*sin(b*PI):-.2,95),34+w,col);line(c,limb([490,y+20],-.7,90,.25,80),34+w,col);circ(c,540+6*sin(b*PI),y-70,52+w/2,col)};body(rim,10);body(dk,0);
 c.strokeStyle=rim;c.lineWidth=15;c.beginPath();c.arc(540+6*sin(b*PI),y-72,60,PI,TAU);c.stroke();
 c.fillStyle='#160833';c.fillRect(300,1375,480,200);c.strokeStyle='#ff5ca8';c.lineWidth=6;c.strokeRect(300,1375,480,200);
 [400,680].forEach((x,i)=>{c.save();c.translate(x,1470);circ(c,0,0,66,'#050210');for(let r=26;r<64;r+=12){c.strokeStyle='#3c2a66';c.lineWidth=2;c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}c.rotate(t*4);poly(c,[[0,0],[62,-12],[62,12]],'rgba(255,255,255,.35)');circ(c,0,0,18,cols[i]);c.restore()});
 // crowd
 for(let r=0;r<3;r++)for(let i=0;i<9+r;i++){const q=r*20+i,n=9+r,s=.8+r*.3,x=(i+.5+(R(q)-.5)*.6)*W/n,yy=1560+r*105+R(q+50)*50-abs(sin(b*PI+R(q)*.9))*44*s,col=['#2b1150','#1a0a36','#08030f'][r];
  circ(c,x,yy,40*s,col);line(c,[[x,yy+85*s],[x,yy+400]],110*s,col);if(R(q+80)>.3)[-1,1].forEach(d=>{if(d>0&&R(q+90)<.45)return;const w=.22*sin(b*PI+q);line(c,limb([x+d*46*s,yy+75*s],d*(2.5+w),88*s,d*(2.95)+w,92*s),24*s,col)});
  if(r==1&&R(q+33)>.7){c.fillStyle='#dff3ff';c.fillRect(x-24,yy-190,48,78);rad(c,x,yy-150,90,'rgba(200,235,255,.5)')}}
 for(let i=0;i<70;i++){const v=170+R(i)*220,yy=mod(R(i+5)*2100+t*v,2100)-90;c.save();c.translate(R(i+9)*W+sin(t*2+i)*50,yy);c.rotate(t*3+i);c.fillStyle=cols[i%4];c.fillRect(-11,-6*cos(t*6+i),22,12*cos(t*6+i));c.restore()}
},
sports(c,t,k){
 c.fillStyle=vgrad(c,0,1450,[0,'#0a0d1f'],[1,'#3a1a2e']);c.fillRect(0,0,W,H);
 for(let r=0;r<17;r++)for(let i=0;i<30;i++){const q=r*31+i,j=abs(sin(t*4+R(q)*6))*9;circ(c,(i+R(q)*.7)*37,640+r*43-j,16,`hsl(${[350,30,220,45][floor(R(q+4)*4)]},${40+r}%,${11+r*1.1+R(q+2)*9}%)`)}
 for(let i=0;i<7;i++){const n=floor(t*5+R(i)),u=mod(t*5+R(i),1);rad(c,R(n*7+i)*W,660+R(n*3+i)*600,70*(1-u),`rgba(255,255,255,${1-u})`)}
 for(let i=0;i<5;i++){const x=100+i*220,a=.18*sin(t*.9+i);poly(c,[[x-20,0],[x+20,0],[x+230+a*1500,1500],[x-230+a*1500,1500]],vgrad(c,0,1500,[0,'rgba(255,220,150,.28)'],[1,'transparent']))}
 c.fillStyle='#141a38';c.fillRect(0,1370,W,90);c.font='900 54px Inter Display';c.fillStyle='#FFB02E';for(let i=-1;i<4;i++)c.fillText('LET\'S GO  ///',i*400-mod(t*160,400),1434);
 c.fillStyle=vgrad(c,1460,H,[0,'#d98a45'],[1,'#7a3f1a']);c.fillRect(0,1460,W,H);for(let i=-14;i<15;i++)line(c,[[540+i*70,1460],[540+i*170,H]],3,'rgba(70,30,5,.35)');line(c,[[0,1700],[W,1700]],9,'rgba(255,255,255,.7)');
 const T=1.75,n=floor(t/T),u=mod(t,T),X=150+R(n+2)*200,rim=[800,1130],REL=.5,LAND=1.12;
 const swish=u>LAND?Math.exp(-(u-LAND)*5)*sin((u-LAND)*26):0;
 // hoop back
 c.fillStyle='#39405f';c.fillRect(985,1040,34,440);c.fillRect(905,1075,100,24);poly(c,[[905,905],[935,880],[935,1150],[905,1175]],'#f2f6ff');c.strokeStyle='#FF3B3B';c.lineWidth=7;c.strokeRect(909,1010,20,90);
 c.strokeStyle='#c22a12';c.lineWidth=13;c.beginPath();c.ellipse(...rim,92,22,0,PI,TAU);c.stroke();
 // player
 const cr=sm(u/.22)*(1-sm((u-.22)/.16)),air=u>.26&&u<1.0?sin((u-.26)/.74*PI):0,py=1735-air*215,hip=[X,py-205+cr*55],sh=[X+12+cr*16,hip[1]-165],up=sm((u-.2)/.26),fol=sm((u-REL)/.12);
 const aa=mix(.7,2.55,up),fa=mix(2.3,mix(3.5,2.35,fol),up),arm=limb([sh[0]+8,sh[1]+12],aa,92,fa,92),arm2=limb([sh[0]-8,sh[1]+12],aa-.15,88,mix(2.1,2.9,up)-fol*.5,85),hand=arm[2];
 const kb=cr*.85+air*.35;
 c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(X,1745,95-air*35,18,0,0,TAU);c.fill();
 const man=(o,col)=>{const s=(p,w,cc)=>line(c,p,w+o,col||cc),sk='#7b4427';s(arm2,30,'#623520');s(limb([hip[0]-12,hip[1]],kb-.12,108,-kb*1.1-.1,105),42,'#623520');s(limb([hip[0]+12,hip[1]],kb+.12,108,-kb+.08,105),44,sk);
  [[-12,-.12,-kb*1.1-.1],[12,.12,-kb+.08]].forEach(([d,a,f])=>{const q=limb([hip[0]+d,hip[1]],kb+a,108,f,105);s([q[0],[mix(q[0][0],q[1][0],.75),mix(q[0][1],q[1][1],.75)]],60,'#e8332a');s([q[2],[q[2][0]+34,q[2][1]+8]],34,'#fff')});
  s([[hip[0],hip[1]-8],[sh[0],sh[1]+22]],86,'#ff4a35');circ(c,sh[0]+16,sh[1]-62,43+o/2,col||sk);if(!col){c.beginPath();c.arc(sh[0]+16,sh[1]-66,44,PI*1.02,PI*1.98);c.fillStyle='#160c0a';c.fill();line(c,[[sh[0]-24,sh[1]-70],[sh[0]+56,sh[1]-70]],12,'#fff');c.font='900 58px Inter Display';c.fillStyle='#fff';c.fillText(String(7+n%3),(hip[0]+sh[0])/2-18,(hip[1]+sh[1])/2+34)}s(arm,32,sk)};
 man(12,'rgba(255,205,120,.9)');man(0);
 // ball
 const relP=(()=>{const a=.3243;return a})(),h0=[X+12+8+sin(2.55)*92+sin(3.5)*92+6,1735-sin((REL-.26)/.74*PI)*215-205-165+12+cos(2.55)*92+cos(3.5)*92-42];
 const ball=u=>{if(u<REL)return null;if(u<LAND){const s=(u-REL)/(LAND-REL);return[mix(h0[0],rim[0],s),mix(h0[1],rim[1],s)-4*190*s*(1-s)]}const f=u-LAND;let y=rim[1]+500*f+1900*f*f;const x=rim[0]+f*20;if(y>1690){const f0=.43,g=f-f0;y=1690-abs(sin(g*PI/.36))*170}return[x,y]};
 const B=ball(u)||[hand[0]+6,hand[1]-42];
 if(u>=REL)for(let i=9;i>0;i--){const q=ball(u-i*.018);if(q)circ(c,q[0],q[1],38-i*3,`rgba(255,${150-i*8},40,${.34-i*.03})`)}
 c.save();c.translate(...B);c.rotate(-t*9);circ(c,0,0,42,'#f07a22');c.strokeStyle='#3a1705';c.lineWidth=5;c.beginPath();c.arc(0,0,42,0,TAU);c.moveTo(-42,0);c.lineTo(42,0);c.moveTo(0,-42);c.lineTo(0,42);c.stroke();[-1,1].forEach(s=>{c.beginPath();c.arc(s*50,0,34,s>0?PI*.62:-PI*.38,s>0?PI*1.38:PI*.38);c.stroke()});c.restore();
 // hoop front + net
 const nb=[52-12*swish,120+26*swish];for(let i=0;i<=8;i++){const a=i/8*2-1;line(c,[[rim[0]+a*90,rim[1]+8],[rim[0]+a*nb[0]+((i%2)*2-1)*7,rim[1]+nb[1]*.5],[rim[0]+a*nb[0]*.9,rim[1]+nb[1]]],4,'rgba(255,255,255,.9)')}[.33,.66].forEach(q=>line(c,[[rim[0]-mix(90,nb[0],q),rim[1]+nb[1]*q],[rim[0]+mix(90,nb[0],q),rim[1]+nb[1]*q]],3,'rgba(255,255,255,.7)'));
 c.strokeStyle='#ff4a22';c.lineWidth=14;c.beginPath();c.ellipse(...rim,92,22,0,0,PI);c.stroke();
 if(u>LAND){const g=(u-LAND)/.6,a=cl(1-g);c.globalAlpha=a;for(let i=0;i<16;i++){const q=i/16*TAU;circ(c,rim[0]+cos(q)*g*250,rim[1]+sin(q)*g*250,11*a,i%2?'#fff':'#FFB02E')}c.font='900 120px Inter Display';c.fillStyle='#fff';c.strokeStyle='#e8332a';c.lineWidth=18;c.strokeText('+3',610,1090-g*70);c.fillText('+3',610,1090-g*70);c.globalAlpha=1}
},
anime(c,t,k){
 c.fillStyle=vgrad(c,0,1500,[0,'#140b3d'],[.45,'#6a2a8a'],[.75,'#ff6a88'],[1,'#ffc27a']);c.fillRect(0,0,W,H);
 rad(c,690,1090,560,'rgba(255,240,190,.75)');circ(c,690,1090,235,'#fff4cf');
 for(let i=0;i<7;i++){const x=mod(R(i)*1500-t*(25+i*9),1700)-300,y=760+i*85;c.fillStyle=`rgba(255,${190+i*8},225,.32)`;for(let j=0;j<5;j++){c.beginPath();c.ellipse(x+j*75,y+sin(j*2+i)*14,95,26+R(i+j)*20,0,0,TAU);c.fill()}}
 const city=(sp,base,lo,hi,w,col,win,seed)=>{const o=t*sp;for(let i=floor(o/w)-1;i<(o+W)/w+1;i++){const x=i*w-o,h=lo+R(i+seed)*(hi-lo);c.fillStyle=col;c.fillRect(x,base-h,w+1,h+700);if(R(i+seed+9)>.55){c.fillRect(x+w*.45,base-h-70,8,70)}else if(R(i+seed+9)<.25)poly(c,[[x-14,base-h],[x+w/2,base-h-48],[x+w+14,base-h]],col);c.fillStyle=win;for(let a=0;a<4;a++)for(let b=0;b<9;b++)if(R(i*50+a*9+b+seed)>.62)c.fillRect(x+16+a*(w-24)/4,base-h+30+b*46,w*.09,20)}};
 city(70,1520,180,480,120,'#8a3f86','rgba(255,225,150,.5)',10);city(200,1620,150,470,170,'#4a1f63','rgba(255,215,120,.75)',400);
 c.globalAlpha=.5;for(let i=0;i<22;i++){const L=200+R(i)*420,x=W-mod(t*(2300+R(i)*1700)+R(i+3)*3000,2600)+300;c.fillStyle='#fff';c.fillRect(x,1000+R(i+8)*760,L,2+R(i+2)*4)}c.globalAlpha=1;
 // rooftops
 const SP=1000,PR=1500,G=300,GY=1650,o=t*SP;for(let i=floor(o/PR)-1;i<(o+W)/PR+1;i++){const x=i*PR-o,w=PR-G;c.fillStyle='#170a2b';c.fillRect(x,GY,w,400);poly(c,[[x-45,GY+34],[x+10,GY-10],[x+w-10,GY-10],[x+w+45,GY+34]],'#2a1246');for(let j=0;j<w/50;j++){c.fillStyle='#3d1b63';c.fillRect(x+14+j*50,GY-6,30,34)}c.fillStyle='#ff9fb0';c.fillRect(x+10,GY-14,w-20,5);if(R(i+70)>.4){c.fillStyle='#170a2b';c.fillRect(x+500,GY-120,70,112);c.fillRect(x+490,GY-135,90,20)}}
 // ninja
 const X=400,wp=mod(o+X,PR),c0=PR-G/2,dx=(wp-c0)/330,jump=abs(dx)<1?1-dx*dx:0,cyc=t*TAU*2.5,y=GY-12-jump*250-(jump?0:abs(sin(cyc))*20),hip=[X,y-158],sh=[X+52,hip[1]-128];
 const ink='#0c0518',rimc='#ffd0a0';
 const leg=p=>{if(jump)return p?[1.15,-.35]:[-.75,-1.5];const s=sin(cyc+p*PI),q=cos(cyc+p*PI);return[.15+s*.95,.15+s*.95-.35-max(0,q)*1.25]};
 const tail=(n,off,len,col,w)=>{const p=[];for(let j=0;j<12;j++)p.push([sh[0]-12-j*len,sh[1]-18+off+sin(t*13-j*.62+n)*j*4.6-j*jump*5]);for(let j=0;j<11;j++)line(c,[p[j],p[j+1]],w*(1-j/14),col)};
 tail(0,0,27,'#ff2f5e',34);tail(1.3,12,22,'#ff6d8d',24);
 const swT=2.4,su=mod(t+1.2,swT),sl=cl(su/.16),sw=su<.45;
 const man=(w,col)=>{[1,0].forEach(p=>{const[a,b]=leg(p),q=limb(hip,a,88,b,88);line(c,q,36+w,col);line(c,[q[2],[q[2][0]+24,q[2][1]+4]],24+w,col)});line(c,[hip,sh],62+w,col);line(c,limb([sh[0]-8,sh[1]+8],-1.0+.3*sin(cyc),70,-1.6,66),27+w,col);circ(c,sh[0]+26,sh[1]-52,41+w/2,col);poly(c,[[sh[0]-8,sh[1]-78],[sh[0]-52,sh[1]-108],[sh[0]+6,sh[1]-96],[sh[0]-10,sh[1]-136],[sh[0]+38,sh[1]-94]],col)};
 man(9,rimc);man(0,ink);line(c,[[sh[0]+34,sh[1]-56],[sh[0]+62,sh[1]-54]],9,'#fff');line(c,[[sh[0]-12,sh[1]-66],[sh[0]+62,sh[1]-72]],11,'#ff2f5e');
 const sa=sw?mix(3.0,.75,sm(sl)):2.0+.12*sin(cyc),ar=limb([sh[0]+4,sh[1]+10],sa-.25,68,sa,60),h=ar[2],bl=sw?sa:sa+1.9;line(c,ar,27,ink);
 line(c,[h,[h[0]+sin(bl)*205,h[1]+cos(bl)*205]],13,'#fff');line(c,[h,[h[0]+sin(bl)*205,h[1]+cos(bl)*205]],6,'#8fefff');
 // targets: spirit orbs sliced in half
 const hitX=X+235,ty=GY-300-0,tx=hitX+(mod(-su+.08,swT))*760,cut=su>=.08&&su<.75;
 const orb=(x,yy,a0,a1,r)=>{c.save();c.translate(x,yy);c.rotate(r);c.beginPath();c.arc(0,0,64,a0,a1);c.closePath();c.fillStyle='#3a0f78';c.fill();c.strokeStyle='#5CE1FF';c.lineWidth=9;c.stroke();c.restore()};
 if(cut){const g=(su-.08)/.67;c.globalAlpha=1-g;orb(hitX+g*120,ty-g*170,PI,TAU,-.5-g*2);orb(hitX+g*60,ty+g*230,0,PI,-.5+g*2);c.globalAlpha=1}
 else if(tx<W+100){rad(c,tx,ty,150,'rgba(92,225,255,.55)');orb(tx,ty+sin(t*6)*8,0,TAU,0);[-22,22].forEach(e=>line(c,[[tx+e-12,ty-14+(e>0?6:-6)*-1],[tx+e+12,ty-14+(e>0?-6:6)*-1]],10,'#fff'))}
 if(su<.5){const a=cl(1-su/.5);c.save();c.translate(X+90,GY-300);c.rotate(-.25);c.globalAlpha=a;c.beginPath();c.arc(0,0,255,-1.5,-1.5+2.7*sm(sl));c.arc(-55,0,250,-1.5+2.7*sm(sl),-1.5,true);c.fillStyle='#fff';c.shadowColor='#5CE1FF';c.shadowBlur=50;c.fill();c.restore();for(let i=0;i<14;i++){const g=su/.5,q=R(i)*TAU;line(c,[[hitX+cos(q)*g*230,ty+sin(q)*g*230],[hitX+cos(q)*(g*230+50*a),ty+sin(q)*(g*230+50*a)]],8*a+.1,'#eaffff')}}
 for(let i=0;i<46;i++){const s=.6+R(i)*1.3,x=W+80-mod(t*(260+R(i+4)*420)*s+R(i+1)*1300,1300),yy=mod(R(i+2)*2000+t*110*s,2000)-40+sin(t*2.4+i)*36;c.save();c.translate(x,yy);c.rotate(t*2.5+i);c.scale(s,s*(.45+.5*abs(cos(t*3+i))));c.beginPath();c.moveTo(0,-15);c.quadraticCurveTo(17,-5,0,17);c.quadraticCurveTo(-17,-5,0,-15);c.fillStyle=i%3?'#ffb7d5':'#ffe1ee';c.fill();c.restore()}
}};
window.drawBG=(c,cat,t,k)=>{c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;const z=1+.045*Math.exp(-k*6);c.setTransform(z,0,0,z,540*(1-z),1300*(1-z));(BG[cat]||BG.gaming)(c,t,k);c.setTransform(1,0,0,1,0,0);
 c.fillStyle=vgrad(c,0,1180,[0,'rgba(4,3,14,.5)'],[.7,'rgba(4,3,14,.56)'],[1,'rgba(4,3,14,0)']);c.fillRect(0,0,W,1180);if(k<.22&&t>1){c.fillStyle=`rgba(255,255,255,${.4*(1-k/.22)})`;c.fillRect(0,0,W,H)}};
