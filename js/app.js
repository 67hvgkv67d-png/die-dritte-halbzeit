(()=>{
  'use strict';
  const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),dialog=$('settings');
  const defaults={up:'KeyW',down:'KeyS',left:'KeyA',right:'KeyD',hit:'Space',pause:'KeyP'};
  const names={up:'Hoch',down:'Runter',left:'Links',right:'Rechts',hit:'Aktion',pause:'Pause'};
  let opt={speed:1,volume:55,mute:false,music:true,effects:true,shake:!matchMedia('(prefers-reduced-motion: reduce)').matches,flash:false,keys:{...defaults}};
  try{const saved=JSON.parse(localStorage.getItem('halbzeit.v1'));if(saved)opt={...opt,...saved,keys:{...defaults,...saved.keys}};}catch{}
  const save=()=>{try{localStorage.setItem('halbzeit.v1',JSON.stringify(opt));}catch{}};
  const held=new Set(),actionPointers=new Set();
  const stick=$('stick'),action=$('action');
  let stickPointer=null,stickX=0,stickY=0;
  let state=Match.create(),mode='menu',last=0,binding='',prevStart=false,prevAction=false,queuedHit=false;
  const label=k=>({Space:'Leertaste',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓'}[k]||k.replace(/^Key|^Digit/,''));
  function labels(){
    $('keys').replaceChildren();for(const [key,title] of [[['up','left','down','right'],'Bewegen'],[['hit'],'Aktion'],[['pause'],'Pause']]){
      const k=document.createElement('kbd');k.textContent=key.map(id=>label(opt.keys[id])).join(' ');
      $('keys').append(k,' '+title+'　');
    }
    $('mute').textContent=opt.mute?'♪ Ton aus':'♪ Ton an';
  }
  function change(m){
    mode=m;queuedHit=false;held.clear();resetStick();actionPointers.clear();document.body.dataset.mode=m;
    $('pause').disabled=m==='menu'||m==='end';$('pause').textContent=m==='paused'?'▶ Weiter':'Ⅱ Pause';
    const panel=$('panel');panel.replaceChildren();
    function el(tag,txt){const e=document.createElement(tag);e.textContent=txt;panel.append(e);return e;}
    if(m==='play')return;
    Sound.stopSpeech();
    el('small',m==='end'?'ABPFIFF':m==='paused'?'UNTERBRECHUNG':'LEVEL 01  /  SPIELTAG');
    el('h2',m==='end'?'Spieltag beendet.':m==='paused'?'Pause.':'Stadionvorplatz');
    if(m==='end'){
      const dl=el('dl','');
      for(const [k,v] of Object.entries({'Szenereputation':state.rep,'Gemeinwohl':state.good,'Geschädigte Personen':state.hurt,'Crew-Aktionen':state.assists,'Polizeikontrollen':state.checks,'Mitgegrölt':state.banners+' ×','Längste Beifallsserie':state.bestCombo+' ×','Pressefotos':state.photos,'Blocksperre':state.blockClosed?'verhängt':'keine','Umgekehrte Fans':state.departed,'Fanradio stumm':Math.round(state.radio)+' s','Vereinsimage':state.good===100?'intakt':state.good>65?'angekratzt':'desolat','Sportlicher Beitrag':'0 Tore'})){
        const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;dl.append(dt,dd);
      }
    }else el('p',m==='paused'?'Der Spieltag wartet.':'Deine Clique zählt Respekt. Der Vorplatz zahlt.');
    const b=el('button',m==='end'?'↻ Neuer Spieltag':m==='paused'?'▶ Weiterspielen':'▶ Spiel starten');b.className='primary';b.onclick=m==='paused'?()=>change('play'):start;
    if(m==='end'||m==='paused')b.focus({preventScroll:true});
  }
  function start(){Sound.enable();Sound.reset();state=Match.create();change('play');Sound.announce(opt);$('news').textContent='Du trägst den gelben Pfeil. Lauf zu einer Figur mit Pluszeichen, um die Crew zu vergrößern.';}
  function pause(){if(dialog.open)return;if(mode==='play')change('paused');else if(mode==='paused')change('play');}
  $('pause').onclick=pause;
  $('mute').onclick=()=>{Sound.enable();opt.mute=!opt.mute;if(opt.mute)Sound.stopSpeech();save();labels();};
  function renderFields(){
    const fields=$('fields');fields.replaceChildren();
    function row(name,control){const l=document.createElement('label');l.append(name,control);fields.append(l);}
    const speed=document.createElement('select');for(const v of [.6,.8,1,1.2])speed.add(new Option(Math.round(v*100)+' %',v));
    speed.value=opt.speed;speed.onchange=()=>opt.speed=+speed.value;row('Spieltempo',speed);
    const vol=document.createElement('input');vol.type='range';vol.min=0;vol.max=100;vol.value=opt.volume;vol.oninput=()=>opt.volume=+vol.value;row('Lautstärke',vol);
    for(const [k,name] of Object.entries({music:'Chiptune-Musik',effects:'Geräusche & Stadion',shake:'Bildschirmerschütterung',flash:'Trefferstern'})){
      const c=document.createElement('input');c.type='checkbox';c.checked=opt[k];c.onchange=()=>opt[k]=c.checked;row(name,c);
    }
    for(const [k,name] of Object.entries(names)){const b=document.createElement('button');b.type='button';b.textContent=label(opt.keys[k]);b.onclick=()=>{binding=k;renderFields();};if(binding===k)b.textContent='Taste drücken …';row(name,b);}
  }
  $('opts').onclick=$('game-opts').onclick=()=>{if(mode==='play')change('paused');binding='';renderFields();dialog.showModal();};
  dialog.onclose=()=>{binding='';save();labels();};
  window.addEventListener('keydown',e=>{
    if(dialog.open){
      if(binding && e.code!=='Escape' && e.code!=='Tab'){
        e.preventDefault();const old=opt.keys[binding],other=Object.keys(opt.keys).find(k=>opt.keys[k]===e.code);
        if(other)opt.keys[other]=old;opt.keys[binding]=e.code;binding='';renderFields();
      }return;
    }
    if((e.code===opt.keys.pause||e.code==='Escape') && ['play','paused'].includes(mode)){e.preventDefault();if(!e.repeat)pause();return;}
    if(mode==='play' && (Object.values(opt.keys).includes(e.code)||e.code.startsWith('Arrow'))){e.preventDefault();held.add(e.code);if(!e.repeat&&e.code===opt.keys.hit)queuedHit=true;}
  });
  window.addEventListener('keyup',e=>held.delete(e.code));
  // Safari kann bei längerem Drücken ein Kontextmenü auslösen.
  $('touch').addEventListener('contextmenu', event => event.preventDefault());
  function positionStick(event){
    const box=stick.getBoundingClientRect();
    const radius=box.width*.28;
    const dx=event.clientX-box.left-box.width/2;
    const dy=event.clientY-box.top-box.height/2;
    const distance=Math.hypot(dx,dy);
    const scale=Math.max(radius,distance);
    stickX=distance<radius*.1?0:dx/scale;
    stickY=distance<radius*.1?0:dy/scale;
    stick.style.setProperty('--stick-x',stickX*radius+'px');
    stick.style.setProperty('--stick-y',stickY*radius+'px');
  }
  function resetStick(){
    stickPointer=null;
    stickX=stickY=0;
    stick.style.removeProperty('--stick-x');
    stick.style.removeProperty('--stick-y');
  }
  stick.onpointerdown=event=>{
    if(mode!=='play'||stickPointer!==null||event.button!==0)return;
    event.preventDefault();
    stickPointer=event.pointerId;
    stick.setPointerCapture(stickPointer);
    positionStick(event);
  };
  stick.onpointermove=event=>{if(event.pointerId===stickPointer)positionStick(event);};
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=event=>{
    if(event.pointerId===stickPointer)resetStick();
  };
  action.onpointerdown=event=>{
    if(mode!=='play'||event.button!==0)return;
    event.preventDefault();
    action.setPointerCapture(event.pointerId);
    actionPointers.add(event.pointerId);
    queuedHit=true;
  };
  action.onpointerup=action.onpointercancel=action.onlostpointercapture=event=>{
    actionPointers.delete(event.pointerId);
  };
  action.onclick=event=>{if(mode==='play'&&event.detail===0)queuedHit=true;};
  const hide=()=>{if(mode==='play')change('paused');};window.addEventListener('blur',hide);document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();});
  const feedback=$('hit-feedback'),scoreElements=new Map();
  function drawScores(camera){
    const visible=new Set();
    for(const effect of mode==='play'||mode==='paused'?state.fx:[]){
      const x=(effect.x-camera.camX)/camera.width;
      const y=(effect.y-camera.camY-17*(1-effect.life))/camera.height;
      if(x<0||x>1||y<0||y>1)continue;
      visible.add(effect);
      let label=scoreElements.get(effect);
      if(!label){
        label=document.createElement('span');
        label.className='hit-score';
        if(effect.photo){
          label.classList.add('photo-feedback');
          label.textContent='PRESSEFOTO';
        }else{
          if(effect.assist)label.classList.add('crew-feedback');
          label.textContent='+'+effect.gain;
          const loss=document.createElement('span');
          loss.className='loss';
          loss.textContent='−'+effect.loss;
          label.append(loss);
        }
        feedback.append(label);
        scoreElements.set(effect,label);
      }
      label.style.left='clamp(43px, '+(100*x)+'%, calc(100% - 43px))';
      label.style.top=100*y+'%';
    }
    for(const [effect,label] of scoreElements){
      if(!visible.has(effect)){label.remove();scoreElements.delete(effect);}
    }
  }
  function frame(t){
    const dt=Math.min(.06,(t-last)/1000);last=t;
    let pad;try{pad=Array.from(navigator.getGamepads?.()||[]).find(Boolean);}catch{}
    const btn=i=>!!pad?.buttons[i]?.pressed,ps=btn(9),pa=btn(0);
    if(!dialog.open){if(ps&&!prevStart){if(mode==='menu'||mode==='end')start();else pause();}else if(pa&&!prevAction && (mode==='menu'||mode==='end'))start();}
    prevStart=ps;prevAction=pa;
    if(mode==='play'){
      const arrows={up:'ArrowUp',left:'ArrowLeft',right:'ArrowRight',down:'ArrowDown'};
      const down=k=>held.has(opt.keys[k])||(arrows[k]&&!Object.values(opt.keys).includes(arrows[k])&&held.has(arrows[k]));
      const axis=i=>Math.abs(pad?.axes[i]||0)>.18?pad.axes[i]:0;
      const x=Number(!!down('right'))-Number(!!down('left'))+stickX+axis(0)+Number(btn(15))-Number(btn(14));
      const y=Number(!!down('down'))-Number(!!down('up'))+stickY+axis(1)+Number(btn(13))-Number(btn(12));
      Match.step(state,dt*opt.speed,{x,y,hit:down('hit')||queuedHit||actionPointers.size>0||pa});queuedHit=false;
      for(const e of state.events){if(e.line)$('news').textContent=e.line;Sound.fx(opt,e.kind);}
      Sound.music(opt,state.elapsed);if(state.over)change('end');
    }
    drawScores(Art.draw(canvas,state,opt,mode!=='menu',mode==='play'||mode==='paused'));
    $('crew-count').textContent=state.crew.length;
    $('rep').textContent=(state.rep<0?'−':'')+String(Math.abs(state.rep)).padStart(3,'0');$('good').textContent=state.good;
    $('heat').textContent='★'.repeat(state.heat)+'☆'.repeat(5-state.heat);$('heat').setAttribute('aria-label',state.heat+' von 5');
    const sec=Math.ceil(state.remaining);$('time').textContent=sec===60?'01:00':'00:'+String(sec).padStart(2,'0');
    requestAnimationFrame(frame);
  }
  labels();change('menu');requestAnimationFrame(frame);
})();
