// Eigene Oszillatorstimmen. Der Audiokontext startet erst nach einer Eingabe.
const Sound=(()=>{
  let ctx,beat=0,next=0;
  const announcement=new Audio('audio/anpfiff.wav');
  function stopSpeech(){announcement.pause();announcement.currentTime=0;}
  function announce(o){if(o.effects&&!o.mute&&o.volume){announcement.volume=o.volume/100;announcement.currentTime=0;announcement.play().catch(()=>{});}}
  function enable(){try{ctx??=new (window.AudioContext||window.webkitAudioContext)();ctx.resume().catch(()=>{});}catch{}}
  function tone(o,f,end,d,type,level){
    if(!ctx||ctx.state!=='running'||o.mute||!o.volume)return;
    const t=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(end,t+d);
    gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(Math.max(.0002,level*o.volume/100),t+.009);
    gain.gain.exponentialRampToValueAtTime(.0001,t+d);osc.connect(gain);gain.connect(ctx.destination);
    osc.start();osc.stop(t+d+.01);
  }
  function fx(o,k){if(!o.effects)return;
    const v={hit:[204,45,.18,'square'],cheer:[230,45,.18,'square'],swing:[100,56,.07,'triangle'],check:[390,710,.26,'sawtooth'],chor:[168,195,.25,'triangle'],banner:[440,330,.18,'square']}[k];
    if(v)tone(o,...v,.08);
    if(k==='hit'||k==='cheer')tone(o,82,39,.2,'triangle',.24);
    if(k==='cheer')tone(o,485,720,.16,'triangle',.075);
  }
  function music(o,t){if(t<next)return;next=t+.25;
    if(o.music){const n=[110,165,220,196,110,147,165,123][beat%8];tone(o,n,n,.14,'triangle',.11);}
    if(o.effects && beat%8===0){for(const f of [132,155,192])tone(o,f,f*1.06,.36,'sawtooth',.008);}
    beat++;
  }
  return {enable,fx,music,announce,stopSpeech,reset(){next=0;}};
})();
