// Reusable "Follow for more" ending: profile icon, follow button, tap, tick. u = seconds since it started.
// Uses profile.jpg if it exists, otherwise the first letter of HANDLE.
const HANDLE='papaweeb6',PIC=new Image();
window.loadPic=()=>new Promise(r=>{PIC.onload=PIC.onerror=r;PIC.src='profile.jpg'});
window.drawFollow=(c,u,col,yt)=>{  // yt = YouTube version with a Subscribe button
 const back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x},CX=540,CY=960,Rr=205,BY=CY+Rr+8,TAP=1.35;
 c.fillStyle=`rgba(4,3,14,${.62*cl(u/.3)})`;c.fillRect(0,0,W,H);
 const s=back(u/.55),done=u>TAP;
 for(let i=0;i<3;i++){const g=mod(u*.6+i/3,1);c.globalAlpha=(1-g)*.5*cl(u/.6);c.strokeStyle=col;c.lineWidth=8;c.beginPath();c.arc(CX,CY,Rr+g*190,0,TAU);c.stroke()}c.globalAlpha=1;
 c.save();c.translate(CX,CY);c.scale(s,s);circ(c,0,0,Rr+14,'#fff');c.beginPath();c.arc(0,0,Rr,0,TAU);c.clip();
 if(PIC.naturalWidth){const m=min(PIC.naturalWidth,PIC.naturalHeight);c.imageSmoothingQuality='high';c.drawImage(PIC,(PIC.naturalWidth-m)/2,(PIC.naturalHeight-m)/2,m,m,-Rr,-Rr,2*Rr,2*Rr)}
 else{const g=c.createLinearGradient(-Rr,-Rr,Rr,Rr);g.addColorStop(0,col);g.addColorStop(1,'#2a1560');c.fillStyle=g;c.fillRect(-Rr,-Rr,2*Rr,2*Rr);c.fillStyle='#fff';c.font='900 250px Inter Display';c.textAlign='center';c.textBaseline='middle';c.fillText(HANDLE[0].toUpperCase(),0,12)}
 c.restore();
 // follow button
 const b=back((u-.35)/.45),press=1-.24*Math.exp(-Math.pow((u-TAP)/.09,2)),pulse=done?1:1+.07*sin(u*11);
 if(u>.35){c.save();c.translate(CX,BY);c.scale(b*press*pulse,b*press*pulse);
  if(yt){c.beginPath();c.roundRect(-222,-66,444,132,66);c.fillStyle='#fff';c.fill();c.beginPath();c.roundRect(-212,-56,424,112,56);c.fillStyle=done?'#e9e9ee':'#ff0033';c.fill();c.fillStyle=done?'#15102a':'#fff';c.font='800 58px Inter Display';c.textAlign='center';c.textBaseline='middle';c.fillText(done?'Subscribed':'Subscribe',0,3)}else{
  circ(c,0,0,84,'#fff');circ(c,0,0,73,done?'#fff':'#fe2c55');
  if(done){const k=cl((u-TAP)/.25);line(c,[[-32,2],[-32+24*min(1,k*2),2+24*min(1,k*2)]],17,'#fe2c55');if(k>.5)line(c,[[-8,26],[-8+42*(k*2-1),26-50*(k*2-1)]],17,'#fe2c55')}
  else{line(c,[[-34,0],[34,0]],17,'#fff');line(c,[[0,-34],[0,34]],17,'#fff')}}c.restore()}
 if(done){const g=cl((u-TAP)/.75),e=1-Math.pow(1-g,3);c.globalAlpha=1-g;for(let i=0;i<20;i++){const q=i/20*TAU;circ(c,CX+cos(q)*(90+e*(210+60*(i%3))),BY+sin(q)*(90+e*(210+60*(i%3))),13*(1-g)+2,['#fe2c55','#fff',col][i%3])}c.globalAlpha=1}
 // pointer
 const inn=sm((u-.6)/.65),outt=sm((u-TAP-.3)/.45),hx=CX+18+(1-inn)*420+outt*420,hy=BY+18+(1-inn)*420+outt*420,dn=1-.12*Math.exp(-Math.pow((u-TAP)/.1,2));
 if(u>.6&&outt<1){c.save();c.translate(hx,hy);c.rotate(-.35);c.scale(dn,dn);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=24;c.beginPath();c.moveTo(-20,8);c.arc(0,8,20,PI,TAU);c.lineTo(20,92);c.quadraticCurveTo(48,80,54,104);c.quadraticCurveTo(80,94,86,118);c.quadraticCurveTo(112,112,114,142);c.lineTo(110,196);c.quadraticCurveTo(98,250,40,250);c.quadraticCurveTo(-14,250,-34,206);c.lineTo(-70,144);c.quadraticCurveTo(-78,112,-44,120);c.lineTo(-20,146);c.closePath();c.fillStyle='#fff';c.fill();c.shadowBlur=0;c.strokeStyle='#15102a';c.lineWidth=8;c.lineJoin='round';c.stroke();c.restore()}
 c.globalAlpha=cl((u-.5)/.3);c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#fff';c.font='800 62px Inter Display';c.fillText(yt?'The Weeb In Space':'@'+HANDLE,CX,BY+185);c.globalAlpha=1;c.textAlign='left';
};
