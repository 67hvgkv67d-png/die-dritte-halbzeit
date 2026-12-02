// Gemalte Kulisse wird einmal gerastert. Die Kamera zeigt mobil einen Ausschnitt.
const Art=(()=>{
  const bg=document.createElement('canvas');bg.width=640;bg.height=370;
  let c=bg.getContext('2d'),seed=81;
  const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);
  function r(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h);}
  function poly(points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill(); }
  function word(t,x,y,size,color){c.font='bold '+size+'px monospace';c.fillStyle=color;c.fillText(t,x,y);}
  r(0,0,640,300,'#90aaa3');
  for(let i=0;i<38;i++){const x=rand()*640,y=rand()*36;r(x,y,rand()*60+7,2,'#b7c3ae');}
  for(let x=0;x<640;x+=11){const h=rand()*24;r(x,48-h,10,h,'#667e78');}
  for(const x of [44,290,580]){r(x,10,3,44,'#485c58');r(x-12,7,26,6,'#354845');for(let i=0;i<6;i++)r(x-11+i*4,8,3,3,'#f8eaca');}
  poly([[0,44],[125,29],[477,29],[640,48],[640,56],[470,38],[130,38],[0,55]],'#2f3c38');
  r(0,54,640,64,'#3b4540');
  for(let row=0;row<5;row++){r(0,55+row*8,640,2,'#708076');for(let x=0;x<640;x+=5){
    const y=53+row*8+rand()*2;r(x,y,3,3,rand()>.42?'#edbd43':'#90876a');r(x-1,y+3,5,3,rand()>.62?'#cb9a2c':'#262f2b');}}
  for(let x=12;x<640;x+=90){r(x,42,4,58,'#303b36');poly([[x,46],[x+2,46],[x+22,32],[x+18,32]],'#52605a');}
  r(0,94,640,51,'#8e9282');r(0,96,640,5,'#50594f');
  for(let x=2;x<640;x+=56){r(x,103,47,37,'#454e45');for(let j=0;j<7;j++)r(x+j*7,105,2,35,'#798276');}
  r(345,93,174,19,'#262d25');r(345,93,174,2,'#eac04c');word('STADION  //  BLOCK III',349,106,12,'#eac04c');
  for(const [x,t] of [[52,'FAIRPLAY*'],[212,'IMAGEPFLEGE AG'],[535,'HEIMSPIEL']]){r(x,118,92,17,'#e2cb87');word(t,x+3,130,10,'#34392e');}
  r(0,142,640,228,'#9b9b88');r(0,145,640,5,'#687467');r(0,151,640,2,'#cec9ac');
  for(let y=157;y<370;y+=9){r(0,y,640,1,'#858d7d');for(let x=(y%2)*13;x<640;x+=29)r(x,y,1,9,'#929582');}
  for(let i=0;i<2000;i++){r(rand()*640,154+rand()*216,2,1,rand()>.5?'#abb09a':'#818b7e');}
  for(const x of [17,103,192,382,515,622]){r(x,147,4,10,'#414d45');r(x,148,4,3,'#f1c84f');}
  // Mobiler Sendewagen und zwei dauerhaft anwesende Stimmen des Fanradios.
  r(417,134,64,16,'#3b463c');r(416,119,51,25,'#d7c584');r(416,126,51,4,'#a97d32');
  poly([[467,126],[476,126],[484,135],[484,145],[467,145]],'#cfb873');r(469,129,7,6,'#55695e');
  r(421,142,9,10,'#29312b');r(470,142,9,10,'#29312b');word('FANRADIO',418,139,9,'#242c25');r(428,110,2,10,'#4b5447');
  for(let x=15;x<640;x+=125){r(x,285,22,4,'#687266');for(let j=1;j<21;j+=3)r(x+j,285,1,3,'#48554c');}
  function rainbow(x,y,width){
    ['#ef6257','#ef973c','#f0c952','#7ab568','#74a6da','#b088c1']
      .forEach((color,index)=>r(x,y+index*2,width,2,color));
  }
  function sprite(n,player){
    let x=Math.round(n.x),y=Math.round(n.y),step=Math.sin(n.walk)>0?1:-1;
    const ink='#242c29',skin=['#d69d75','#a87656','#e0b48d','#b98160','#dcaa81'][n.style];
    const coat={spieler:'#2c332e',passant:'#9e6659',gast:'#325e9b',fan:'#d5a636',presse:'#71877b',ordner:'#d89242',ultra:'#514d38',polizei:'#506b7a',radio:'#62857a',zuschauer:'#a58f5e'}[n.role];
    r(x-7,y-1,15,3,'#727b6b');r(x-4,y-8,3,8+step,ink);r(x+1,y-8,3,8-step,ink);
    r(x-6,y-16,12,10,ink);r(x-5,y-15,10,7,coat);r(x-7,y-13,2,5,skin);r(x+5,y-13,2,5,skin);
    r(x-4,y-22,8,7,ink);r(x-3,y-21,6,6,skin);r(x+(n.face>0?2:-3),y-19,1,1,ink);
    if(n.style===2){r(x-4,y-23,8,3,'#623f38');r(x-5,y-21,3,9,'#623f38');}
    if(n.role==='polizei'){r(x-5,y-23,10,3,ink);r(x-4,y-21,9,1,'#9ab6be');r(x-3,y-12,2,2,'#c7c599');}
    if(['spieler','fan','ultra'].includes(n.role)){r(x-5,y-16,10,3,'#ffd13d');r(x+2,y-14,2,5,'#ffd13d');}
    if(n.role==='gast'){
      r(x-3,y-14,2,7,'#eee8d7');r(x+1,y-14,2,7,'#eee8d7');
      r(x-5,y-16,10,2,'#eee8d7');r(x-3,y-16,2,2,'#477ec3');r(x+2,y-14,3,7,'#477ec3');
      r(x+2,y-11,3,2,'#eee8d7');
    }
    if(n.role==='presse'){r(x+1,y-15,8,5,ink);r(x+5,y-14,2,2,'#c9d6c3');}
    if(n.role==='ordner'){r(x-5,y-11,10,2,'#e9dfad');}
    if((n.role==='radio' && n.style===1)||n.hijab){r(x-4,y-24,8,4,'#805471');r(x-5,y-21,3,8,'#805471');r(x-5,y-16,10,3,'#805471');}
    if((n.role==='radio' && n.style===2)||n.wheelchair){r(x-7,y-9,3,8,ink);r(x-7,y-7,10,7,ink);r(x-5,y-6,6,4,'#b3c0ac');r(x+5,y-3,3,3,ink);}
    if(n.role==='radio'){r(x+5,y-18,2,6,ink);r(x+4,y-19,4,3,'#45514a');}
    if(n.flag){r(x+6,y-31,2,20,ink);rainbow(x+8,y-31,15);}
    if(n.role==='ultra'){
      if(n.crewSlot===undefined){
        r(x-5,y-37,11,11,'#232a23');r(x-3,y-33,7,3,'#ffdc62');r(x-1,y-35,3,7,'#ffdc62');
      }else{
        r(x-5,y-33,5,4,'#ffdc62');r(x+1,y-33,5,4,'#ffdc62');
      }
    }
    if(player){poly([[x-4,y-30],[x+4,y-30],[x,y-26]],'#ffe158');}
  }
  function drawSwing(p,duration,angle){
    const progress=1-duration/.3;
    const extension=progress<.22?-2:progress<.66?11:5;
    const facing=Math.cos(angle)<-.1?-1:1;
    const shoulder={x:p.x+4*facing,y:p.y-13};
    const fistX=shoulder.x+facing*6+Math.cos(angle)*extension;
    const fistY=shoulder.y+Math.sin(angle)*extension+(progress<.22?-4:0);
    c.strokeStyle='#242c29';c.lineWidth=6;c.beginPath();c.moveTo(shoulder.x,shoulder.y);
    c.lineTo(fistX,fistY);c.stroke();
    c.strokeStyle='#5e5a44';c.lineWidth=3;c.stroke();
    r(fistX-2,fistY-2,5,5,'#d59d75');
  }
  function draw(canvas,s,opt,active,full){
    const box=canvas.getBoundingClientRect();
    const aspect=box.width/Math.max(1,box.height);
    const height=full?Math.min(246,Math.round(640/aspect)):300;
    const width=Math.min(640,Math.max(1,Math.round(aspect*height)));
    if(canvas.width!==width)canvas.width=width;
    if(canvas.height!==height)canvas.height=height;
    c=canvas.getContext('2d');c.imageSmoothingEnabled=false;
    const camX=Math.round(Math.max(0,Math.min(640-width,(active?s.player.x:425)-width/2)));
    const camY=full?Math.round(Math.max(0,Math.min(bg.height-height,s.player.y-height*.53))):0;
    const shake=opt.shake&&s.shake>.04?Math.round(Math.sin(s.elapsed*88)*3):0;
    c.fillStyle='#9b9b88';c.fillRect(0,0,width,height);
    c.save();c.translate(-camX+shake,-camY);c.drawImage(bg,0,0);
    const crowd=s.people.filter(n=>!n.departed&&(!n.away||n.away>2.65)).map(n=>{
      if(!n.away)return n;
      const recoil=(3-n.away)*46;
      return {...n,x:n.x+n.recoilX*recoil,y:n.y+n.recoilY*recoil-Math.sin((3-n.away)*9)*7};
    });
    const allies=crowd.filter(n=>n.crewSlot!==undefined && n.swing).map(n=>{
      const lunge=Math.sin(Math.PI*(1-n.swing/.3))*12;
      return {...n,x:n.x+Math.cos(n.swingAngle)*lunge,y:n.y+Math.sin(n.swingAngle)*lunge};
    });
    const group=[...crowd.filter(n=>n.crewSlot===undefined||!n.swing),...allies,s.player,{role:'radio',x:433,y:157,style:1,walk:0,face:1},{role:'radio',x:453,y:159,style:2,walk:0,face:-1}];
    group.sort((a,b)=>a.y-b.y).forEach(n=>sprite(n,n===s.player));
    if(s.banner){r(287,183,66,15,'#34392e');word('SPRUCHBAND',290,194,10,'#ffd13d');r(290,198,2,17,'#514c39');r(349,198,2,17,'#514c39');
      if(s.bannerTopic===1){
        r(308,166,24,16,'#272e26');rainbow(310,168,20);
        c.strokeStyle='#252a24';c.lineWidth=2;c.beginPath();c.moveTo(309,181);c.lineTo(331,166);c.stroke();
      }
    }
    if(s.blockClosed){
      r(253,55,179,35,'#454e45');
      for(let y=59;y<90;y+=7)r(253,y,179,1,'#697368');
      r(298,62,90,16,'#282d26');
      word('BLOCK GESPERRT',300,73,9,'#ffdb54');
    }
    if(s.swing)drawSwing(s.player,s.swing,s.swingAngle);
    for(const member of allies)drawSwing(member,member.swing,member.swingAngle);
    for(const f of s.fx){
      if(f.impact && opt.flash && f.life>.72)word('✦',f.x-5,f.y+5,18,'#fff0ac');
      if(f.impact && f.life>.68){
        r(f.x-10,f.y-3,5,2,'#efe0ab');
        r(f.x+8,f.y-3,5,2,'#efe0ab');
        r(f.x-1,f.y-11,2,5,'#efe0ab');
      }
    }
    c.restore();
    return {camX:camX-shake,camY,width,height};
  }
  return {draw};
})();
