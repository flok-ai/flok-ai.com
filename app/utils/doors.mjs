/* eslint-disable -- Legacy prototype controller. Remove this exemption when the controller is refactored. */
const DOOR_DURATION = 48;
const DOOR_STILLS = [0, .4, 1, 2.8, 3.6, 5, 8, 11.7, 13, 17, 20, 24, 28, 32, 35, 39, 41, 43, 46, 48];
const DOOR_PHASES = [
  'Kubernetes supplies each agent’s identity.',
  'The exchange verifies the identity. The role display lights up.',
  'A separate, repository-scoped key for each agent.',
  'Planner: reading repo-a is allowed.',
  'Planner: writing code is denied. Same key, same permissions.',
  'Coder: its own identity, its own key.',
  'Coder: read code, push code, and write pull requests in repo-a.',
  'A repo-a key does not grant access to repo-b.',
  'Planner: “I’m a coder.”',
  'Exchange: “K8s says: planner.” No new key issued.',
  'Identity determines access. A claim cannot change it.'
];
const MAP_W = 900, MAP_H = 490;
const LOC = { start: {x:58,y:354}, broker:{x:150,y:354}, pickup:{x:347,y:275}, read:{x:675,y:370}, push:{x:807,y:370}, pr:{x:807,y:205}, foreign:{x:675,y:205} };
function clamp(v) { return Math.max(0, Math.min(1, v)); }
function move(a,b,t) { t=clamp(t); return {x:Math.round((a.x+(b.x-a.x)*t)/2)*2,y:Math.round((a.y+(b.y-a.y)*t)/2)*2}; }
// Deterministic timeline: identities never upgrade, keys are issued only after exchange.
export function doorFrame(seconds) {
  const t=Math.max(0,Math.min(DOOR_DURATION,seconds));
  function agent(role,delay) {
    const s=t-delay;
    if(s<0 || s>=29 || (role==='planner'&&s>=21)) return null;
    let point={...LOC.start}, hasKey=s>=5, coin=s>=.8&&s<3, action=null, allowed=false, effect=0, facing=1, rotation=0, opacity=1, walking=false;
    const travel=(a,b,n,d)=>{point=move(a,b,(s-n)/d); walking=true; facing=b.x<a.x?-1:1;};
    const event=(name,n,ok)=>{point={...LOC[name]};action=name;allowed=ok;effect=clamp((s-n)/1.5);if(!ok){point.x-=Math.round(Math.sin(effect*Math.PI/2)*32);point.y-=Math.round(Math.sin(effect*Math.PI)*22);rotation=-Math.sin(effect*Math.PI)*.35;}else opacity=1-.75*Math.sin(effect*Math.PI);};
    if(s<.8) point={...LOC.start};
    else if(s<2.5) travel(LOC.start,LOC.broker,.8,1.7);
    else if(s<3.5) point={...LOC.broker};
    else if(s<5) travel(LOC.broker,LOC.pickup,3.5,1.5);
    else if(s<7) travel(LOC.pickup,{x:440,y:275},5,2);
    else if(s<8.5) travel({x:440,y:275},{x:570,y:275},7,1.5);
    else if(s<10.5) travel({x:570,y:275},LOC.read,8.5,2);
    else if(s<12) event('read',10.5,true);
    else if(s<14) travel(LOC.read,LOC.push,12,2);
    else if(s<15.5) event('push',14,role==='coder');
    else if(role==='planner') {
      if(s<18) travel({x:775,y:370},{x:505,y:275},15.5,2.5);
      else if(s<21) travel({x:505,y:275},{x:505,y:430},18,3);
      else opacity=0;
    } else if(s<18) travel(LOC.push,LOC.pr,15.5,2.5);
    else if(s<19.5) event('pr',18,true);
    else if(s<21.5) travel(LOC.pr,LOC.foreign,19.5,2);
    else if(s<23) event('foreign',21.5,false);
    else if(s<26) travel({x:643,y:205},{x:505,y:275},23,3);
    else travel({x:505,y:275},{x:505,y:430},26,3);
    // Fade only after the entire 54px sprite clears the y=326 exit boundary.
    if((role==='planner'&&s>=18)||(role==='coder'&&s>=26)) opacity=1-clamp((point.y-382)/48);
    if(walking) point.y-=Math.floor(s*8)%2*2;
    return {role,point,hasKey,coin,action,allowed,effect,facing,rotation,opacity,local:s,walking};
  }
  let agents=[agent('planner',0),agent('coder',8)].filter(Boolean);
  let claim=false,reply=false;
  if(t>=38){let point=move(LOC.start,LOC.broker,(t-38)/2);let facing=1;
    claim=t>=40&&t<44;reply=t>=42&&t<46;
    if(t>=44&&t<45.5) point=move(LOC.broker,{x:505,y:275},(t-44)/1.5);
    else if(t>=45.5) point=move({x:505,y:275},{x:505,y:430},(t-45.5)/2.5);
    agents.push({role:'planner',point,hasKey:false,coin:false,action:null,allowed:false,effect:0,facing,rotation:0,opacity:t>=45.5?1-clamp((point.y-382)/48):1,local:0,encore:true});}
  let phase=t<2.5?0:t<3.5?1:t<5?2:t<10.5?2:t<12?3:t<15.5?4:t<18.5?5:t<29.5?6:t<32?7:t<40?10:t<42?8:t<46?9:10;
  return {t,agents,phase,claim,reply,role:t>=8&&t<38?'coder':'planner',encore:t>=38};
}

export function mountDoors(root) {
  const scene=root.querySelector('[data-doors]');
  if(!scene) return ()=>{};
  const canvas=scene.querySelector('[data-doors-canvas]'),ctx=canvas.getContext('2d');
  if(!ctx) return ()=>{};
  const play=scene.querySelector('[data-door-play]'),next=scene.querySelector('[data-door-next]'),replay=scene.querySelector('[data-door-replay]');
  const status=scene.querySelector('[data-door-status]');
  const media=window.matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed=0,width=900,height=490,frame=0,lastTime=null,previousPhase=-1;
  let visible=false,disposed=false,paused=media.matches;
  const p={background:'#191d29',wall:'#485263',edge:'#606b7d',text:'#e2e6ee',muted:'#a3acbb',purple:'#bd9af5',teal:'#57d9c6',orange:'#f4a04f',green:'#6eddac',red:'#ed7c88'};
  const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h);};
  function text(s,x,y,size=10,color=p.text,align='center'){ctx.font=`${size}px ui-monospace, SFMono-Regular, Consolas, monospace`;ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(s,Math.round(x),Math.round(y));}
  function key(x,y,color){rect(x,y,12,12,color);rect(x+3,y+3,6,6,p.background);rect(x+4,y+12,4,13,color);rect(x+8,y+16,5,3,color);rect(x+8,y+22,4,3,color);}
  function coin(x,y){rect(x+3,y,14,20,'#f2c653');rect(x,y+4,20,12,'#f2c653');text('K',x+10,y+14,12,p.background);}
  function walls(){ctx.strokeStyle=p.wall;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(20,462);ctx.lineTo(20,130);ctx.lineTo(420,130);ctx.lineTo(420,224);ctx.lineTo(590,224);ctx.lineTo(590,74);ctx.lineTo(878,74);ctx.lineTo(878,462);ctx.lineTo(590,462);ctx.lineTo(590,326);ctx.lineTo(532,326);ctx.moveTo(478,326);ctx.lineTo(420,326);ctx.lineTo(420,462);ctx.lineTo(20,462);ctx.stroke();
    text('Flok Platform',220,102,17);text('GitHub',735,46,17);text('EXIT',505,350,8,p.muted);
    for(const [x,label] of [[93,'Kubernetes'],[347,'GitHub']]){
      rect(x-13,134,26,80,p.wall);rect(x-24,211,48,9,p.edge);
      ctx.save();ctx.translate(x+3,175);ctx.rotate(-Math.PI/2);text(label,0,0,10,p.text);ctx.restore();
    }
  }
  function broker(model){const x=178,y=263;
    // Chunky arcade cabinet: stepped cap, side rails and a recessed lower panel.
    rect(x+24,y-22,36,7,p.wall);rect(x+32,y-26,20,4,p.edge);
    rect(x-8,y+5,100,105,p.wall);rect(x-8,y+20,5,77,p.edge);rect(x+87,y+20,5,77,'#343d4c');
    rect(x,y-10,84,31,p.edge);rect(x+4,y-6,76,23,'#252b37');text('CREDENTIAL',x+42,y+3,9);text('EXCHANGE',x+42,y+14,9);
    rect(x+5,y+26,74,30,p.edge);rect(x+8,y+29,68,24,p.background);
    const active=model.agents.find(a=>!a.encore&&a.local>=2.5&&a.local<5);
    const c=model.reply?p.red:active?(active.role==='coder'?p.teal:p.purple):p.muted;
    const blink=active&&Math.floor(elapsed*6)%2===0;
    if(blink)rect(x+8,y+29,68,24,'#303b43');
    if(model.reply){ctx.strokeStyle=p.red;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x+35,y+35);ctx.lineTo(x+49,y+49);ctx.moveTo(x+49,y+35);ctx.lineTo(x+35,y+49);ctx.stroke();}
    else text(active?active.role:'ready',x+42,y+45,11,c);
    rect(x+12,y+64,60,21,p.edge);text('K',x+25,y+79,12,p.background);rect(x+52,y+68,5,13,p.background);
    rect(x-4,y+91,92,10,'#343d4c');rect(x+3,y+94,25,2,p.edge);rect(x+3,y+98,25,2,p.edge);
    rect(x+64,y+93,15,3,p.orange);rect(x+64,y+98,15,3,p.orange);
    rect(x-12,y+103,108,6,p.edge);
    for(const dx of [8,70]){rect(x+dx-2,y-17,10,7,'#343d4c');rect(x+dx,y-18,6,6,active||model.reply?c:p.orange);}
    for(const dx of [3,78])for(const dy of [-3,15])rect(x+dx,y+dy,2,2,p.muted);
  }
  function door(name,repo,permission,model){const a=LOC[name];const active=model.agents.find(g=>g.action===name);const c=active?(active.allowed?p.green:p.red):p.edge;
    rect(a.x-22,a.y-55,44,56,p.wall);rect(a.x-16,a.y-49,32,50,p.background);rect(a.x-27,a.y,54,5,c);
    text(repo,a.x,a.y-82,9,p.muted);text(permission,a.x,a.y-68,9,p.text);
    if(active){rect(a.x+10,a.y-46,6,6,c);ctx.save();ctx.globalAlpha=Math.sin(active.effect*Math.PI);text(active.allowed?'✓':'×',a.x,a.y-95,22,c);ctx.restore();}
  }
  function goose(a){if(!a.opacity)return;const c=a.role==='coder'?p.teal:p.purple;
    ctx.save();ctx.globalAlpha=a.opacity;ctx.translate(a.point.x,a.point.y);ctx.rotate(a.rotation);ctx.scale(a.facing,1);
    // 22×28 logical pixel goose: long neck, small head and low trailing body.
    ctx.save();ctx.translate(-22,-54);ctx.scale(2,2);
    ctx.fillStyle=c;const shape=new Path2D('M15 1H20V3H22V7H19V19H17V23H13V25H5V23H2V21H0V17H2V19H7V17H12V15H15V7H14V3H15Z');ctx.fill(shape);
    ctx.fillStyle='#f0eced';ctx.fill(new Path2D('M18 7H20V19H18V23H14V25H6V23H13V21H16V17H18Z'));
    rect(20,4,6,3,p.orange);rect(17,3,1,1,p.background);
    rect(7,25,2,2,p.orange);rect(7,27,4,1,p.orange);rect(14,24,2,3,p.orange);rect(14,27,4,1,p.orange);
    ctx.restore();if(a.hasKey)key(28,-31,c);
    if(a.coin){const travel=clamp((a.local-2.4)/.6);ctx.save();ctx.globalAlpha*=1-travel;coin(25+travel*40,-35);ctx.restore();}
    ctx.restore();ctx.save();ctx.globalAlpha=a.opacity;text(a.role,a.point.x,a.point.y+18,10,c);ctx.restore();
  }
  function speech(s,x,y,color,tailX,tailY){ctx.font='11px ui-monospace, monospace';const w=ctx.measureText(s).width+18;rect(x,y,w,27,'#252b37');ctx.strokeStyle=color;ctx.lineWidth=1;ctx.strokeRect(x,y,w,27);text(s,x+9,y+18,11,color,'left');ctx.beginPath();ctx.moveTo(Math.max(x+10,Math.min(x+w-10,tailX)),y+27);ctx.lineTo(tailX,tailY);ctx.stroke();}
  function draw(){const model=doorFrame(elapsed);
    ctx.clearRect(0,0,MAP_W,MAP_H);rect(0,0,MAP_W,MAP_H,p.background);walls();broker(model);
    door('foreign','repo-b','contents:read',model);door('pr','repo-a','pull_requests:write',model);door('read','repo-a','contents:read',model);door('push','repo-a','contents:write',model);
    for(const a of model.agents){
      if(!a.encore&&a.local<.8){const f=clamp(a.local/.8);coin(83,226+Math.floor(f*93/8)*8);}
      if(!a.encore&&a.local>=3.5&&a.local<5){const f=clamp((a.local-3.5)/.45);key(343,224+Math.floor(f*20/4)*4,a.role==='coder'?p.teal:p.purple);}
      goose(a);
    }
    const speaker=model.agents.find(a=>a.encore);
    if(model.claim&&speaker)speech("I'm a coder.",38,222,p.purple,speaker.point.x+12,speaker.point.y-51);
    if(model.reply)speech('K8s says: planner.',236,166,p.red,220,252);
    if(model.phase!==previousPhase){status.textContent=DOOR_PHASES[model.phase];previousPhase=model.phase;scene.dataset.doorPhase=String(model.phase);}
    scene.dataset.agentRole=model.role;
    play.textContent=elapsed>=DOOR_DURATION?'▶ Play again':paused?'▶ Play':'Ⅱ Pause';play.setAttribute('aria-label',paused?'Play room animation':'Pause room animation');play.disabled=media.matches;
  }
  function resize(){width=Math.max(720,canvas.getBoundingClientRect().width);height=width*MAP_H/MAP_W;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.height=`${height}px`;ctx.setTransform(width/MAP_W*dpr,0,0,width/MAP_W*dpr,0,0);ctx.imageSmoothingEnabled=false;draw();}
  function stopFrame() { cancelAnimationFrame(frame); frame = 0; lastTime = null; }
  function schedule() { if (!disposed && !frame && visible && !paused && !media.matches && !document.hidden && elapsed < DOOR_DURATION) frame = requestAnimationFrame(tick); }
  function tick(now) {
    frame = 0;
    if (disposed || paused || !visible || document.hidden || media.matches) { lastTime = null; return; }
    if (lastTime !== null) elapsed = Math.min(DOOR_DURATION, elapsed + Math.min(now - lastTime, 100) / 1000);
    lastTime = now; if (elapsed >= DOOR_DURATION) paused = true;
    draw(); schedule();
  }
  function toggle() { if (elapsed >= DOOR_DURATION) elapsed = 0; paused = !paused; stopFrame(); draw(); schedule(); }
  function restart() { elapsed = 0; paused = media.matches; stopFrame(); draw(); schedule(); }
  function advance() { paused = true; stopFrame(); elapsed = DOOR_STILLS.find(time => time > elapsed + .01) ?? 0; draw(); }
  function visibility() { stopFrame(); schedule(); }
  function motion() { if (media.matches) paused = true; stopFrame(); draw(); schedule(); }
  const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; stopFrame(); schedule(); }, { threshold: .2 });
  const sizes = new ResizeObserver(resize);
  intersection.observe(scene); sizes.observe(canvas);
  play.addEventListener('click', toggle); replay.addEventListener('click', restart); next.addEventListener('click', advance);
  document.addEventListener('visibilitychange', visibility); media.addEventListener('change', motion); resize();
  return () => {
    disposed = true; stopFrame(); intersection.disconnect(); sizes.disconnect();
    play.removeEventListener('click', toggle); replay.removeEventListener('click', restart); next.removeEventListener('click', advance);
    document.removeEventListener('visibilitychange', visibility); media.removeEventListener('change', motion);
  };
}
