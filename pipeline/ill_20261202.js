// ===== Escenas: cambiar de compañía de luz no te deja sin luz (2026-12-02) · kit en ill40.js (usa kitchen/person de ill.js, tariffCard de ill31.js, houseFront/smartphone de ill4.js, thinkBubble de ill9.js, dayCells de ill29.js, xBadge de ill26.js, qMarks de ill14.js, coinsFrom/scr de ill_20261029.js, costMeter de ill5.js) =====
function ccP(o){return Object.assign({x:420,y:1240,apron:false,shirt:'#2fa38a'},o);}
function ccGrip(x,y,s,side){return [x+(side==='R'?92:-92)*s,y+128*s];}
ILL.cc_fondo=(c,t)=>{ILL.cocina_fondo(c,t);};
// gancho: mira la oferta de la compañía nueva… y piensa en la casa a oscuras; la devuelve y lo paga en la factura
ILL.cc_gancho=(c,t)=>{const s=c._s,M=c._m;const co=M.com?ease(E(t,M.com-0.4,0.6)):ease(E(t,s+0.2,0.6));const mi=M.mie?E(t,M.mie-0.2,0.5):0;const os=M.osc?E(t,M.osc-0.3,0.6):0;const pa=M.pag?E(t,M.pag-0.2,0.6):0;
 g.save();camLerp(t,s,6,[1.15,540,1040],[1.22,520,1030]);kitchen(t,{stove:false});
 const back=ease(os);const cx=lerp(lerp(760,700,co),680,back),cy=lerp(lerp(1160,960,co),1080,back);
 const o=ccP({rh:ccGrip(cx,cy,0.95,'L'),lh:[330,1170],look:mi>0.2&&pa<0.5?[-0.8,-0.6]:[0.8,0.2],mouth:os>0.4?'worry':'smile',brow:os>0.4?1:0});
 person(o,t);tariffCard(cx,cy,0.95,lerp(0.04,0.3,back),{kind:'nue',hl:co*(1-mi),t,dim:back*0.6});hands(o);counterFront();
 const [hx,hy]=scr(380,900),[kx,ky]=scr(cx,cy-60);g.restore();
 thinkBubble(195,760,92,mi*(1-pa*0.7),[hx,hy],(x,y)=>{houseFront(x,y+62,112,t,0,1-ease(os));if(os>0.5)txt('?',x+64,y-58,40,C.red,900,'center',cl(os*2-1));});
 labelTag('«¿Y SI ME QUEDO SIN LUZ?»',720,700,mi*(1-pa),C.gray);
 if(M.pag){coinsFrom(kx,ky,t,M.pag-0.1,7,900,1250);costMeter(70,1360,260,pa,C.red);}};
// pregunta temprana: la tarjeta de la nueva en la mano, mira a cámara
ILL.cc_pregunta=(c,t)=>{const s=c._s,M=c._m;const up=ease(E(t,s,0.5));const ca=M.cam?E(t,M.cam-0.2,0.4):0;const q=M.q?E(t,M.q,0.4):0;
 g.save();cam(1.22,540,1000);kitchen(t,{stove:false});
 const rx=720,ry=lerp(1060,950,up)-40*ca;const o=ccP({rh:ccGrip(rx,ry,0.9,'L'),lh:[300,1170],look:[0,0.1],mouth:'smile',brow:q>0.5?1:0});
 person(o,t);tariffCard(rx,ry,0.9,0.06,{kind:'nue',hl:ca,t});hands(o);counterFront();const [hx,hy]=scr(420,860);g.restore();
 qMarks(hx,hy-40,t,q);};
// fuente: OCU · 10 casillas de días laborables que se llenan; antes eran 21
ILL.cc_fuente=(c,t)=>{const s=c._s,M=c._m;ILL.cc_fondo(c,t);const ap=E(t,s+0.3,0.5);const d0=M.die||s+3;const an=M.ant?E(t,M.ant-0.1,0.5):0;const rg=M.reg?E(t,M.reg-0.2,0.4):0;
 const W5=['LUN','MAR','MIÉ','JUE','VIE'];const days=[...Array(10)].map((_,i)=>({n:i+1,sub:W5[i%5]}));
 labelTag('📜 REGLAMENTO NUEVO · 2026',540,850,rg,C.blue);
 dayCells(137,905,150,124,5,days,i=>({a:cl(ap*2-i*0.08),fill:E(t,d0-0.4+i*0.11,0.25),col:C.green,star:i===9?E(t,d0+0.9,0.4):0}));
 if(an>0){pillDraw('ANTES: 21 DÍAS',540,1255,C.red,'#fff',32,cl(an*3),eob(an));g.save();g.globalAlpha=cl(an*2-0.6);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(410,1255);g.lineTo(670,1255);g.stroke();g.restore();}};
// mecanismo 1: la luz no se corta; tu compañía te la sigue dando hasta el día del cambio y luego la nueva
ILL.cc_luz=(c,t)=>{const s=c._s,M=c._m;const co=M.cor?E(t,M.cor-0.2,0.5):0;const si=M.sig?E(t,M.sig-0.2,0.5):0;const ca=M.cam||s+5;const sw=0.6;
 const p=t<ca?sw*ease(E(t,s+0.2,Math.max(0.5,ca-s-0.4))):sw+(1-sw)*ease(E(t,ca,1.3));const nk=ease(E(t,ca-0.2,0.5));
 g.save();cam(1.12,540,1010);kitchen(t,{stove:false});pendantLamp(820,790,t,1);
 const rx=720,ry=960;const o=ccP({rh:ccGrip(rx,ry,0.85,'L'),lh:[320,1170],look:[0.7,-0.6+0.6*si],mouth:'smile'});
 person(o,t);if(nk<1)tariffCard(rx,ry,0.85,0.05,{kind:'ant',hl:si*(1-nk),t,dim:0});if(nk>0){g.save();g.globalAlpha*=nk;tariffCard(rx,ry,0.85,0.05,{kind:'nue',hl:nk,t});g.restore();}
 hands(o);counterFront();g.restore();
 supplyLine(170,1340,740,t,{p,sw,a:ease(E(t,s,0.4))});
 labelTag('✓ LA LUZ NO SE CORTA',540,650,co,C.green);
 if(M.dia)check(170+740*sw,1240,30,E(t,M.dia,0.4));};
// mecanismo 2: el contador y los cables son los mismos; solo cambia la factura (quién te cobra)
ILL.cc_contador=(c,t)=>{const s=c._s,M=c._m;const cn=M.con?E(t,M.con-0.2,0.5):0;const cb=M.cab?E(t,M.cab-0.2,0.5):0;const mi=M.mis?E(t,M.mis-0.2,0.4):0;const qu=M.qui?ease(E(t,M.qui-0.2,0.9)):0;const fa=M.fac?E(t,M.fac-0.1,0.4):0;
 g.save();camLerp(t,s,1.5,[1.05,540,1020],[1.15,560,1010]);kitchen(t,{stove:false});
 elecMeter(840,1000,0.85,t,{hl:cn*(1-mi),cab:cb});
 const pt=ease(cn)*(1-ease(qu));const bx=lerp(250,200,qu),by=1000;
 const o=ccP({x:430,rh:[lerp(560,700,pt),lerp(1170,1010,pt)],lh:[bx+40,by+130],look:[pt>0.3?0.9:-0.6,0.1],mouth:fa>0.3?'smile':'flat'});
 person(o,t);
 compBill(bx-lerp(0,260,qu),by,0.85,lerp(-0.06,-0.4,qu),'#d98a1f','TU COMPAÑÍA',1-qu);
 compBill(bx+lerp(-260,0,qu),by,0.85,lerp(0.3,-0.06,qu),C.blue,'LA NUEVA',qu);
 hands(o);counterFront();const [mx,my]=scr(840,860);g.restore();
 labelTag('EL MISMO CONTADOR',mx,my-30,cn,C.amber);
 if(mi>0)check(mx+150,my+120,30,mi);
 labelTag('SOLO CAMBIA QUIÉN TE COBRA',540,1460,fa,C.blue);};
// qué hacer: firmar con la nueva desde el móvil; lo tramita ella, gratis; ni llamar a la antigua ni pedir la baja
ILL.cc_tramite=(c,t)=>{const s=c._s,M=c._m;const tr=M.tra?E(t,M.tra-0.2,0.5):E(t,s+0.3,0.5);const gr=M.gra?E(t,M.gra-0.2,0.5):0;const ll=M.lla?E(t,M.lla-0.2,0.5):0;const bj=M.baj?E(t,M.baj-0.2,0.5):0;
 g.save();cam(1.15,540,1010);kitchen(t,{stove:false});
 const o=ccP({x:270,rh:[400,1060],lh:[160,1170],look:[0.6,0.5],mouth:'smile'});person(o,t);smartphone(400,1010,1.5,0.12,tr*(1-gr),t);hands(o);counterFront();g.restore();
 const rows=[['✍️','LO TRAMITA LA NUEVA',tr,true],['🆓','GRATIS',gr,true],['📞','LLAMAR A LA ANTIGUA',ll,false],['📄','PEDIR LA BAJA',bj,false]];
 rows.forEach(([ic,tx,k,ok],i)=>{if(k<=0)return;const y=900+i*120;g.save();g.globalAlpha*=cl(k*2);g.translate(lerp(60,0,ease(k)),0);
  g.fillStyle='rgba(6,10,20,0.78)';rr(560,y-48,470,96,24);g.fill();emoji(ic,610,y,46);txt(tx,650,y+2,26,'#fff',900,'left',1,300);g.restore();
  if(ok)check(990,y,26,k);else xBadge(990,y,k,28);});
 labelTag('CNMC: EL CAMBIO ES GRATIS',540,650,gr,C.blue);};
