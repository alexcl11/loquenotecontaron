// ===== Kit de ilustración (40): cambiar de compañía de luz — tarjetas «tu compañía» / «la nueva», contador digital genérico, factura de una compañía, línea de suministro sin cortes, lámpara de techo =====
// tarjetas nuevas para tariffCard (ill31.js): 'ant' = tu compañía de siempre (ámbar), 'nue' = la compañía nueva (azul). Genéricas, sin marca.
TR_K.ant={col:'#d98a1f',t1:'TU COMPAÑÍA',t2:'DE SIEMPRE',ic:'🏠'};
TR_K.nue={col:'#3d7bff',t1:'COMPAÑÍA NUEVA',t2:'OFERTA',ic:'✨'};
// contador de luz digital genérico (sin marca). (x,y) centro, 200×260 a escala 1. o: kwh (texto del LCD), hl 0–1 (borde que brilla), cab 0–1 (pulso en los cables que bajan), t
function elecMeter(x,y,s,t,o={}){g.save();g.translate(x,y);g.scale(s,s);
 // cables que salen por abajo
 const cw=[-44,0,44];cw.forEach((dx,i)=>{g.strokeStyle='#1a1e2a';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(dx,120);g.lineTo(dx,250);g.stroke();
  if((o.cab||0)>0){const ph=((t*1.6+i*0.3)%1);g.save();g.globalAlpha=o.cab;g.strokeStyle=C.amber;g.lineWidth=8;g.beginPath();g.moveTo(dx,120+ph*100);g.lineTo(dx,120+ph*100+30);g.stroke();g.restore();}});
 if(o.hl>0){g.save();g.globalAlpha*=o.hl*(0.6+0.4*Math.sin(t*6));g.strokeStyle=C.amber;g.lineWidth=12;rr(-110,-140,220,280,24);g.stroke();g.restore();}
 g.fillStyle='rgba(0,0,0,0.25)';rr(-94,-122,200,260,18);g.fill();
 g.fillStyle='#ece7db';rr(-100,-130,200,260,18);g.fill();
 g.fillStyle='#cfc8b8';rr(-100,-130,200,40,[18,18,0,0]);g.fill();txt('CONTADOR',0,-110,20,'#4a4436',900);
 g.fillStyle='#16261d';rr(-78,-76,156,58,10);g.fill();txt(o.kwh||'04827',0,-47,34,'#7dffa0',900,'center',1,140);txt('kWh',58,-6,16,'#6b6455',800);
 const led=0.5+0.5*Math.sin(t*7);g.fillStyle=`rgba(229,72,77,${0.35+0.65*led})`;g.beginPath();g.arc(-56,-4,8,0,7);g.fill();
 g.fillStyle='#d9d3c4';rr(-80,24,160,82,12);g.fill();g.fillStyle='#b9b2a2';[-50,0,50].forEach(dx=>{g.beginPath();g.arc(dx,65,9,0,7);g.fill();});
 g.restore();}
// factura de una compañía (genérica): cabecera de color col con texto label; (x,y) centro, 240×300 a escala 1; a = opacidad
function compBill(x,y,s,rot,col,label,a=1){if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(rot||0);g.scale(s,s);
 g.fillStyle='rgba(0,0,0,0.25)';rr(-112,-140,236,300,14);g.fill();
 g.fillStyle='#f7f4ec';rr(-120,-150,240,300,14);g.fill();g.fillStyle=col;rr(-120,-150,240,62,[14,14,0,0]);g.fill();
 txt('⚡ FACTURA',0,-130,18,'#fff',900);txt(label,0,-104,22,'#fff',900,'center',1,220);
 g.fillStyle='#d9d3c4';[190,130,170,110,150].forEach((w,i)=>{rr(-100,-66+i*24,w,9,4);g.fill();});
 g.fillStyle='#ebe6da';rr(-100,62,200,40,10);g.fill();g.fillStyle=col;rr(-100,62,70,40,[10,0,0,10]);g.fill();
 g.fillStyle='#2a3040';for(let i=0;i<20;i++){const w=rnd(i+60)>0.5?4:2;g.fillRect(-90+i*9,114,w,18);}
 g.restore();}
// línea de suministro de x a x+w (centro vertical y): tramo ámbar «TU COMPAÑÍA» hasta sw (0–1) y azul «LA NUEVA» después; p = cursor 0–1 con una bombilla encendida encima; a = opacidad
function supplyLine(x,y,w,t,o={}){const a=o.a??1;if(a<=0)return;const p=o.p??0,sw=o.sw??0.6;g.save();g.globalAlpha*=a;
 g.fillStyle='rgba(6,10,20,0.78)';rr(x-40,y-120,w+80,220,28);g.fill();
 g.fillStyle='#2a3550';rr(x,y-14,w,28,14);g.fill();
 const p1=Math.min(p,sw);if(p1>0){g.fillStyle='#d98a1f';rr(x,y-14,w*p1,28,14);g.fill();}
 if(p>sw){g.fillStyle=C.blue;rr(x+w*sw-14,y-14,w*(p-sw)+14,28,[0,14,14,0]);g.fill();}
 // marca del día del cambio
 const xs=x+w*sw;g.save();g.setLineDash([10,8]);g.strokeStyle='#dfe5f0';g.lineWidth=4;g.beginPath();g.moveTo(xs,y-44);g.lineTo(xs,y+30);g.stroke();g.restore();
 txt('📅 CAMBIO',xs,y+58,24,'#dfe5f0',900);
 txt('TU COMPAÑÍA',x+w*sw*0.42,y+58,24,'#f2c27a',900,'center',cl(p*4));
 txt('LA NUEVA',x+w*(sw+(1-sw)*0.55),y+58,24,'#8fb3ff',900,'center',cl((p-sw)*6));
 // bombilla siempre encendida sobre el cursor
 const cx=x+w*p,cy=y-70;const hg=g.createRadialGradient(cx,cy,4,cx,cy,64);hg.addColorStop(0,'rgba(255,220,140,0.65)');hg.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=hg;g.beginPath();g.arc(cx,cy,64,0,7);g.fill();
 emoji('💡',cx,cy,56);g.restore();}
// lámpara de techo colgante (pantalla redonda) en (x,y) = borde inferior de la pantalla; cuelga desde y−len; on 0–1 = cono de luz cálida
function pendantLamp(x,y,t,on=1,len=220){const sw=Math.sin(t*1.1)*0.025;g.save();g.translate(x,y-len);g.rotate(sw);
 g.strokeStyle='#1a1e2a';g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.lineTo(0,len-60);g.stroke();
 if(on>0){g.save();g.globalAlpha=0.22*on;const cg=g.createLinearGradient(0,len,0,len+520);cg.addColorStop(0,'rgba(255,214,140,1)');cg.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=cg;g.beginPath();g.moveTo(-60,len);g.lineTo(60,len);g.lineTo(260,len+520);g.lineTo(-260,len+520);g.closePath();g.fill();g.restore();}
 g.fillStyle='#d98a1f';g.beginPath();g.moveTo(-26,len-62);g.lineTo(26,len-62);g.quadraticCurveTo(80,len-40,84,len);g.lineTo(-84,len);g.quadraticCurveTo(-80,len-40,-26,len-62);g.closePath();g.fill();
 g.fillStyle=on>0.5?'#fff1c8':'#8e98ad';g.beginPath();g.ellipse(0,len,46,12,0,0,Math.PI);g.fill();g.restore();}
