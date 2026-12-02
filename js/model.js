// Weltkoordinaten bezeichnen den Bodenpunkt unter einer Figur.
const Match = (() => {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const dist = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
  const roles = ['passant','gast','fan','ultra','presse','ordner','polizei','polizei','gast','fan','passant','ultra'];
  const random = (a,b) => a+Math.random()*(b-a);
  function person(role,i) {
    return {role,x:random(15,625),y:random(170,286),dir:random(0,6.28),turn:0,
      face:1,walk:0,away:0,style:i%5,phase:random(0,6),index:i};
  }
  function create(){
    return {player:{...person('spieler',0),x:318,y:219},people:roles.map(person),
      rep:0,good:100,heat:0,checks:0,hurt:0,remaining:60,elapsed:0,cool:0,
      swing:0,shake:0,grace:0,radio:0,silence:0,banner:0,banners:0,nextBanner:10,ticker:8,fx:[],over:false,events:[]};
  }
  function move(p,x,y,speed,dt){
    const len=Math.max(1,Math.hypot(x,y));
    p.x=clamp(p.x+x/len*speed*dt,8,632);
    p.y=clamp(p.y+y/len*speed*dt,158,294);
    if(Math.abs(x)>.05)p.face=Math.sign(x);
    p.walk+=Math.hypot(x,y)/len*dt*speed*.12;
  }
  function message(s,kind,line){s.events.push({kind,line});}
  function strike(s){
    s.cool=.45;s.swing=.24;
    const p=s.player;
    const n=s.people.filter(n=>!n.away && ['passant','gast','fan','ultra'].includes(n.role) && dist(p,n)<23)
      .sort((a,b)=>dist(p,a)-dist(p,b))[0];
    if(!n){message(s,'swing','');return;}
    p.face=Math.sign(n.x-p.x)||1;
    const score=n.role==='gast'?25:10, loss=n.role==='gast'?7:5;
    s.rep+=score;s.good=Math.max(0,s.good-loss);s.hurt++;
    s.heat=Math.min(5,s.heat+1);s.shake=.18;n.away=3;s.silence=4;
    s.fx.push({x:n.x,y:n.y-24,label:'PLOPP! +'+score,life:.8});
    const cheers=s.people.some(other=>other!==n && other.role==='ultra' && !other.away && dist(p,other)<65);
    if(cheers){s.rep+=5;s.fx.at(-1).label='BEIFALL +'+(score+5);}
    message(s,'hit',cheers?'Die Clique klatscht. Das Fanradio verstummt.':'Das Fanradio unterbricht die Übertragung.');
  }
  const lines=['Die Aufarbeitung wurde angekündigt.','Fairplay wurde vorübergehend deaktiviert.','Die Szene nennt es Tradition.','Das Fanradio meldet: Der Ball ist rund.','Die Eintrittskarte gilt auch für Fußball.'];
  function step(s,dt,input){
    if(s.over)return;
    s.events=[];s.elapsed+=dt;s.remaining=Math.max(0,60-s.elapsed);
    for(const k of ['cool','grace','swing','shake','silence'])s[k]=Math.max(0,s[k]-dt);
    if(s.silence)s.radio+=dt;
    move(s.player,input.x,input.y,75,dt);
    // Das Spruchband ist eine befristete Gruppenentscheidung an einem fiktiven Ort.
    if(s.elapsed>=s.nextBanner){
      s.nextBanner+=18;s.banner=7;
      const topic=s.nextBanner%36===28?'Frauen im Block':'queere Gästefans';
      message(s,'banner','Spruchband gegen '+topic+'. Am Banner: Aktion zum Mitgrölen.');
    }
    if(s.banner){
      s.banner=Math.max(0,s.banner-dt);
      if(input.hit && !s.cool && dist(s.player,{x:320,y:214})<31){
        s.banner=0;s.banners++;s.rep+=20;s.good=Math.max(0,s.good-8);
        s.silence=5;s.heat=Math.min(5,s.heat+1);s.cool=.65;
        s.fx.push({x:320,y:194,label:'CHOR +20',life:.8});
        message(s,'chor','Der Block zählt die Lautstärke. Die Reporterin streicht ihr Interview.');
      }else if(!s.banner)message(s,'ticker','Das Spruchband hängt schief. Der Chor verpasst seinen Einsatz.');
    }
    if(input.hit && !s.cool)strike(s);
    for(const n of s.people){
      if(n.away){n.away=Math.max(0,n.away-dt);if(!n.away)Object.assign(n,person(n.role,n.index));continue;}
      const p=s.player,d=dist(p,n),dx=(p.x-n.x)/(d||1),dy=(p.y-n.y)/(d||1);
      n.turn-=dt;
      if(n.turn<=0){n.turn=random(.7,3);n.dir=random(0,6.28);}
      let x=Math.cos(n.dir),y=Math.sin(n.dir),speed=8;
      n.ignores=n.role==='polizei' && Math.floor(s.elapsed/7+n.index)%3===1;
      if(n.role==='polizei' && s.heat && !s.grace && !n.ignores){
        x=dx;y=dy;speed=32+s.heat*5;
        if(d<11){s.rep-=30;s.checks++;s.grace=4;s.heat=0;
          message(s,'check','Personalien aufgenommen. Szene quittiert mit −30.');
          if(s.checks>=3){s.over=true;break;}
        }
      }else if(s.silence && d<70){
        const approaching=['presse','ordner','ultra'].includes(n.role);
        x=dx*(approaching?1:-1);y=dy*(approaching?1:-1);speed=approaching?14:28;
      }
      move(n,x,y,speed,dt);
    }
    for(const f of s.fx)f.life-=dt;s.fx=s.fx.filter(f=>f.life>0);
    s.ticker-=dt;
    if(s.ticker<=0 && !s.banner && !s.events.length){s.ticker=random(6,9);message(s,'ticker',lines[Math.floor(Math.random()*lines.length)]);}
    if(!s.remaining)s.over=true;
  }
  return {create,step};
})();
