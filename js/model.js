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
    const crowd=roles.map(person);
    crowd.push(person('ultra',crowd.length));
    const crewCandidates=crowd.filter(n=>n.role==='ultra');
    const meetupPositions=[[289,194],[437,239],[193,252]];
    crewCandidates.forEach((n,i)=>{[n.x,n.y]=meetupPositions[i];});
    const spectators=[
      {x:347,y:179,flag:true,style:3},
      {x:391,y:191,hijab:true,style:1},
      {x:405,y:176,wheelchair:true,style:2}
    ];
    spectators.forEach((traits,i)=>crowd.push({...person('zuschauer',roles.length+1+i),...traits}));
    const openingPositions=[[282,232],[360,213],[330,258]];
    openingPositions.forEach(([x,y],i)=>Object.assign(crowd[i],{x,y}));
    return {player:{...person('spieler',0),x:318,y:219},people:crowd,crew:[],assists:0,
      rep:0,good:100,heat:0,checks:0,hurt:0,remaining:60,elapsed:0,cool:0,
      swing:0,swingAngle:0,combo:0,comboTime:0,bestCombo:0,blockClosed:false,departed:0,photos:0,bannerTopic:0,shake:0,grace:0,radio:0,silence:0,banner:0,banners:0,nextBanner:10,ticker:8,fx:[],over:false,events:[]};
  }
  function move(p,x,y,speed,dt){
    const len=Math.max(1,Math.hypot(x,y));
    p.x=clamp(p.x+x/len*speed*dt,8,632);
    p.y=clamp(p.y+y/len*speed*dt,158,294);
    if(Math.abs(x)>.05)p.face=Math.sign(x);
    p.walk+=Math.hypot(x,y)/len*dt*speed*.12;
  }
  function message(s,kind,line){s.events.push({kind,line});}
  function updateCrew(s,dt){
    const player=s.player;
    for(const n of s.people){
      if(n.role!=='ultra'||n.crewSlot!==undefined||n.away||dist(n,player)>18)continue;
      n.crewSlot=s.crew.length;
      s.crew.push(n);
      message(s,'crew','Crew +1. Ein Hooligan schließt sich dir an.');
    }
    const heading=player.heading||0;
    for(const n of s.crew){
      n.swing=Math.max(0,(n.swing||0)-dt);
      const flank=[-.75,.75,0][n.crewSlot];
      const spacing=n.crewSlot===2?40:29;
      const x=clamp(player.x-Math.cos(heading+flank)*spacing,8,632)-n.x;
      const y=clamp(player.y-Math.sin(heading+flank)*spacing,158,294)-n.y;
      const distance=Math.hypot(x,y);
      if(distance>3)move(n,x,y,Math.min(115,distance*10),dt);
    }
  }
  function strike(s){
    s.cool=.46;s.swing=.3;
    const p=s.player;
    const n=s.people.filter(n=>!n.away && !n.departed && n.crewSlot===undefined && ['passant','gast','fan','ultra','zuschauer'].includes(n.role) && dist(p,n)<29)
      .sort((a,b)=>dist(p,a)-dist(p,b))[0];
    s.swingAngle=n?Math.atan2(n.y-p.y,n.x-p.x):p.heading||0;
    if(!n){message(s,'swing','');return;}
    p.face=Math.sign(n.x-p.x)||p.face;
    n.recoilX=Math.cos(s.swingAngle);
    n.recoilY=Math.sin(s.swingAngle);
    const assistant=s.crew.filter(member=>dist(member,n)<42)
      .sort((a,b)=>dist(a,n)-dist(b,n))[0];
    if(assistant){
      assistant.swing=.3;
      assistant.swingAngle=Math.atan2(n.y-assistant.y,n.x-assistant.x);
      assistant.face=Math.cos(assistant.swingAngle)<0?-1:1;
      s.assists++;
    }
    const score=(n.role==='gast'?25:10)+(assistant?5:0);
    const loss=(n.role==='gast'?7:5)+(assistant?2:0);
    s.rep+=score;s.good=Math.max(0,s.good-loss);s.hurt++;
    s.heat=Math.min(5,s.heat+1);s.shake=.22;n.away=3;s.silence=4;
    const cheers=s.people.some(other=>other!==n && other.role==='ultra' && !other.away && dist(p,other)<75);
    if(cheers){
      s.combo=s.comboTime>0?s.combo+1:1;
      s.comboTime=5;
      s.bestCombo=Math.max(s.bestCombo,s.combo);
    }
    const bonus=cheers?5*Math.min(s.combo,4):0;
    s.rep+=bonus;
    s.fx.push({x:n.x,y:n.y-19,gain:score+bonus,loss,life:.95,impact:true,assist:!!assistant});
    const applause=s.combo>1?s.combo+'× Beifall in Folge.':'Die Clique klatscht.';
    const photographer=s.people.find(other=>other.role==='presse'&&dist(n,other)<64);
    if(photographer){
      s.photos++;
      s.fx.push({x:photographer.x,y:photographer.y-27,photo:true,life:1.2});
      message(s,'photo','Pressefoto: Die Aktion ist dokumentiert.');
    }
    message(s,cheers?'cheer':'hit',cheers?applause+' Das Fanradio verstummt.':'Das Fanradio unterbricht die Übertragung.');
  }
  const lines=['Die Aufarbeitung wurde angekündigt.','Fairplay wurde vorübergehend deaktiviert.','Die Szene nennt es Tradition.','Das Fanradio meldet: Der Ball ist rund.','Die Eintrittskarte gilt auch für Fußball.'];
  function step(s,dt,input){
    if(s.over)return;
    s.events=[];s.elapsed+=dt;s.remaining=Math.max(0,60-s.elapsed);
    for(const k of ['cool','grace','swing','shake','silence','comboTime'])s[k]=Math.max(0,s[k]-dt);
    if(s.silence)s.radio+=dt;
    if(Math.hypot(input.x,input.y)>.1)s.player.heading=Math.atan2(input.y,input.x);
    move(s.player,input.x,input.y,88,dt);
    updateCrew(s,dt);
    // Das Spruchband ist eine befristete Gruppenentscheidung an einem fiktiven Ort.
    if(s.elapsed>=s.nextBanner){
      s.nextBanner+=18;s.banner=7;
      s.bannerTopic=Math.round((s.nextBanner-28)/18)%3;
      const topic=['Frauen im Block','queere Gästefans','einen Gästespieler'][s.bannerTopic];
      message(s,'banner',(topic==='einen Gästespieler'?'Rassistisches Spruchband gegen ':'Spruchband gegen ')+topic+'. Am Banner: Aktion zum Mitgrölen.');
    }
    if(s.banner){
      s.banner=Math.max(0,s.banner-dt);
      if(input.hit && !s.cool && dist(s.player,{x:320,y:214})<31){
        s.banner=0;s.banners++;s.rep+=20;s.good=Math.max(0,s.good-8);
        s.silence=5;s.heat=Math.min(5,s.heat+1);s.cool=.65;
        s.fx.push({x:320,y:194,gain:20,loss:8,life:.95});
        message(s,'chor','Der Block zählt die Lautstärke. Die Reporterin streicht ihr Interview.');
      }else if(!s.banner)message(s,'ticker','Das Spruchband hängt schief. Der Chor verpasst seinen Einsatz.');
    }
    if(input.hit && !s.cool)strike(s);
    if(!s.blockClosed && s.good<=75){
      s.blockClosed=true;
      for(const fan of s.people.filter(n=>n.role==='fan'||n.role==='zuschauer'))fan.leaving=true;
      message(s,'ticker','Teilweise Blocksperre. Friedliche Fans drehen um.');
    }
    for(const n of s.people){
      if(n.departed||n.crewSlot!==undefined)continue;
      if(n.leaving && !n.away){
        const direction=n.exitDirection??=(n.x<320?-1:1);
        move(n,direction,0,85,dt);
        if(n.x===8||n.x===632){n.departed=true;s.departed++;}
        continue;
      }
      if(n.away){
        n.away=Math.max(0,n.away-dt);
        if(!n.away){
          if(n.leaving){
            n.departed=true;
            s.departed++;
          }else{
            Object.assign(n,person(n.role,n.index),{style:n.style});
          }
        }
        continue;
      }
      const p=s.player,d=dist(p,n),dx=(p.x-n.x)/(d||1),dy=(p.y-n.y)/(d||1);
      n.turn-=dt;
      if(n.turn<=0){n.turn=random(.7,3);n.dir=random(0,6.28);}
      let x=Math.cos(n.dir),y=Math.sin(n.dir),speed=8;
      n.ignores=n.role==='polizei' && Math.floor(s.elapsed/7+n.index)%3===1;
      if(n.role==='polizei' && s.heat && !s.grace && !n.ignores){
        x=dx;y=dy;speed=32+s.heat*5;
        if(d<11){s.rep-=30;s.checks++;s.comboTime=0;s.grace=4;s.heat=0;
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
