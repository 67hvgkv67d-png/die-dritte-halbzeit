// Ausführen mit node --test tests/model.cjs. Keine Pakete erforderlich.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Match = vm.runInNewContext(fs.readFileSync(require.resolve('../js/model.js'),'utf8')+'\nMatch');
const idle = {x:0,y:0,hit:false};
const act = {...idle,hit:true};
function quiet(){
  const s=Match.create();
  s.people.forEach(n=>{n.x=10;n.y=290;});
  return s;
}
test('Rundenzeit und Bewegungsgrenzen',()=>{
  const s=quiet();
  for(let i=0;i<3601;i++)Match.step(s,1/60,{x:1,y:1,hit:false});
  assert.equal(s.over,true);assert.equal(s.remaining,0);assert.equal(s.player.x,632);
  assert.equal(s.player.y,294);assert.equal(s.good,100);
});
test('Rollenspezifische Punkte, Trefferschutz und nachrückende Figuren',()=>{
  for(const [role,points,loss] of [['gast',25,7],['passant',10,5]]){
    const s=quiet(),n=s.people.find(n=>n.role===role);
    Object.assign(n,{x:s.player.x,y:s.player.y});
    Match.step(s,.01,act);Match.step(s,.01,act);
    assert.equal(s.rep,points);assert.equal(s.good,100-loss);assert.equal(s.hurt,1);assert.equal(s.heat,1);
    for(let i=0;i<200;i++)Match.step(s,.02,idle);
    assert.equal(n.away,0);assert.equal(n.role,role);
  }
});
test('Beifall der Clique erhöht die Reputation',()=>{
  const s=quiet();const n=s.people[0],u=s.people.find(n=>n.role==='ultra');
  Object.assign(n,{x:s.player.x,y:s.player.y});Object.assign(u,{x:s.player.x+40,y:s.player.y});
  Match.step(s,.02,act);assert.equal(s.rep,15);
});
test('Spruchband vorbeiziehen lassen oder mitgrölen',()=>{
  for(const join of [false,true]){
    const s=quiet();s.elapsed=9.99;
    Match.step(s,.02,join?act:idle);
    for(let i=0;i<400;i++)Match.step(s,.02,idle);
    assert.equal(s.banners,Number(join));assert.equal(s.rep,join?20:0);
    assert.equal(s.good,join?92:100);assert.equal(s.banner,0);
    if(join)assert(s.radio>4.9);
  }
});
test('Dritte Kontrolle beendet die Runde',()=>{
  const s=quiet(),cop=s.people.find(n=>n.role==='polizei');
  for(let i=0;i<3;i++){s.heat=1;s.grace=0;Object.assign(cop,{x:s.player.x,y:s.player.y});Match.step(s,.01,idle);}
  assert.equal(s.checks,3);assert.equal(s.rep,-90);assert.equal(s.over,true);assert(s.remaining>59);
});

test('Bejubelte Treffer bauen eine Serie auf, die eine Kontrolle beendet',()=>{
  const s=quiet();
  const first=s.people.find(n=>n.role==='passant');
  const second=s.people.find(n=>n.role==='gast');
  const ultra=s.people.find(n=>n.role==='ultra');
  Object.assign(ultra,{x:s.player.x+45,y:s.player.y});
  Object.assign(first,{x:s.player.x+14,y:s.player.y});
  Match.step(s,.01,act);
  for(let i=0;i<50;i++)Match.step(s,.01,idle);
  Object.assign(ultra,{x:s.player.x+45,y:s.player.y});
  Object.assign(second,{x:s.player.x+14,y:s.player.y});
  Match.step(s,.01,act);
  assert.equal(s.rep,50);
  assert.equal(s.good,88);
  assert.equal(s.bestCombo,2);
  const cop=s.people.find(n=>n.role==='polizei');
  Object.assign(cop,{x:s.player.x,y:s.player.y});
  Match.step(s,.01,idle);
  assert.equal(s.checks,1);
  assert.equal(s.comboTime,0);
  assert.equal(s.bestCombo,2);
});

test('Blocksperre leert den Fansektor und zählt abwandernde Fans einmal',()=>{
  const s=quiet();
  s.good=76;
  Match.step(s,.01,idle);
  assert.equal(s.blockClosed,false);
  s.good=75;
  Match.step(s,.01,idle);
  assert.equal(s.blockClosed,true);
  for(let i=0;i<60;i++)Match.step(s,.02,idle);
  assert.equal(s.departed,s.people.filter(n=>n.role==='fan'||n.role==='zuschauer').length);
});

test('Zuschauer verwenden unabhängig vom Aussehen dieselben Trefferregeln',()=>{
  for(const trait of ['flag','hijab','wheelchair']){
    const s=quiet();
    const spectator=s.people.find(n=>n[trait]);
    const style=spectator.style;
    Object.assign(spectator,{x:s.player.x+10,y:s.player.y});
    Match.step(s,.01,act);
    assert.equal(s.rep,10);
    assert.equal(s.good,95);
    assert(spectator.away>0);
    for(let i=0;i<320;i++)Match.step(s,.01,idle);
    assert.equal(spectator.away,0);
    assert.equal(spectator[trait],true);
    assert.equal(spectator.style,style);
  }
});

test('Crew rekrutiert einmal, folgt und schlägt nur bei einer passenden Aktion mit',()=>{
  const s=quiet();
  const member=s.people.find(n=>n.role==='ultra');
  const guest=s.people.find(n=>n.role==='gast');
  Object.assign(member,{x:s.player.x-10,y:s.player.y});
  Match.step(s,.01,idle);
  assert.equal(s.crew.length,1);
  const oldX=member.x;
  for(let i=0;i<60;i++)Match.step(s,.01,{...idle,x:1});
  assert.equal(s.crew.length,1);
  assert(member.x>oldX+10);
  Object.assign(guest,{x:s.player.x+1,y:s.player.y});
  Match.step(s,.01,idle);
  assert.equal(s.assists,0);
  assert.equal(s.good,100);
  Match.step(s,.01,act);
  assert.equal(s.assists,1);
  assert.equal(s.hurt,1);
  assert.equal(s.good,91);
  assert.equal(s.rep,35);
  assert(member.swing>0);
});
