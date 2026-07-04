(() => {
  const intro = document.getElementById('intro');
  const startBtn = document.getElementById('startBtn');
  const jumpBtn = document.getElementById('jumpBtn');
  const music = document.getElementById('music');
  const roo = document.getElementById('kangaroo');
  const obsLayer = document.getElementById('obstacles');
  const cue = document.getElementById('cue');
  const particles = document.getElementById('particles');
  const stateText = document.getElementById('stateText');
  const scoreEl = document.getElementById('score');
  const comboEl = document.getElementById('combo');

  let running=false, jumping=false, over=false, score=0, combo=0, speed=360;
  let last=0, spawnTimer=0, cueTimer=0, cueActive=false, cueUntil=0, obstacles=[];
  const obstacleTypes=['rock','log','cactus'];
  const jumpCueSeconds=[4.3,6.0,7.7,9.4,12.5,14.2,15.9,17.6,20.7,22.4,24.1,25.8,29.2,30.9,32.6,34.3,38.0,39.7,41.4,43.1,46.6,48.3,50.0,51.7,55.0,56.7,58.4,60.1,64.0,65.7,67.4,69.1,72.4,74.1,75.8,77.5];
  let nextCueIndex=0;

  function unlockAndStart(e){
    if(e){ e.preventDefault(); e.stopPropagation(); }
    intro.classList.add('hidden');
    if(!running && !over) startGame();
    doJump();
  }

  function bindTap(el, fn){
    ['pointerup','touchend','click'].forEach(type=>el.addEventListener(type, fn, {passive:false}));
  }
  bindTap(intro, unlockAndStart);
  bindTap(startBtn, unlockAndStart);
  bindTap(jumpBtn, (e)=>{ if(e){e.preventDefault(); e.stopPropagation();} if(!running && !over) startGame(); doJump(); });
  bindTap(document.getElementById('gameStage'), (e)=>{ if(running){ e.preventDefault(); doJump(); }});

  function startGame(){
    running=true; over=false; last=performance.now(); spawnTimer=0; cueTimer=0; score=0; combo=0; speed=360; obstacles=[]; obsLayer.innerHTML=''; nextCueIndex=0;
    stateText.textContent=' läuft'; scoreEl.textContent='0'; comboEl.textContent='0';
    music.currentTime=0; music.volume=.88;
    const p = music.play();
    if(p && p.catch) p.catch(()=>{stateText.textContent=' läuft ohne Audio';});
    requestAnimationFrame(loop);
  }

  function doJump(){
    if(over) return restart();
    if(jumping) return;
    jumping=true; roo.classList.remove('jump'); void roo.offsetWidth; roo.classList.add('jump');
    if(cueActive){ combo++; score += 120 + combo*15; burst(130, window.innerHeight*0.62, 16); } else { score += 15; combo=0; }
    scoreEl.textContent=score; comboEl.textContent=combo;
    setTimeout(()=>{ jumping=false; roo.classList.remove('jump'); }, 580);
  }

  function spawnObstacle(){
    const type=obstacleTypes[Math.floor(Math.random()*obstacleTypes.length)];
    const el=document.createElement('div'); el.className='obstacle '+type;
    obsLayer.appendChild(el); obstacles.push({el,x:window.innerWidth+80,type,passed:false});
  }

  function showCue(){
    cue.classList.remove('show'); void cue.offsetWidth; cue.classList.add('show'); cueActive=true; cueUntil=performance.now()+850;
  }

  function loop(t){
    if(!running) return; const dt=Math.min((t-last)/1000,.033); last=t;
    speed += dt*3.5; spawnTimer -= dt; cueTimer += dt;
    const audioTime = music.currentTime || cueTimer;
    if(nextCueIndex<jumpCueSeconds.length && audioTime>=jumpCueSeconds[nextCueIndex]){ showCue(); spawnObstacle(); nextCueIndex++; }
    if(spawnTimer<=0){ spawnObstacle(); spawnTimer=2.4+Math.random()*1.2; }
    if(cueActive && t>cueUntil) cueActive=false;
    const rooRect = roo.getBoundingClientRect();
    for(const ob of obstacles){
      ob.x -= speed*dt; ob.el.style.transform=`translateX(${ob.x}px)`;
      if(!ob.passed && ob.x < window.innerWidth*.13){ ob.passed=true; score+=35; scoreEl.textContent=score; }
      const r=ob.el.getBoundingClientRect();
      const shrink=18;
      const hit = r.left+shrink < rooRect.right-shrink && r.right-shrink > rooRect.left+shrink && r.top+shrink < rooRect.bottom-shrink && r.bottom-shrink > rooRect.top+shrink && !jumping;
      if(hit){ gameOver(); return; }
    }
    obstacles = obstacles.filter(o=>{ if(o.x < -160){ o.el.remove(); return false;} return true; });
    requestAnimationFrame(loop);
  }

  function gameOver(){
    running=false; over=true; music.pause(); roo.classList.add('dance'); stateText.textContent=' Game Over – tap für Restart'; burst(window.innerWidth*.5, window.innerHeight*.45, 40);
  }
  function restart(){ over=false; roo.classList.remove('dance'); startGame(); }
  function burst(x,y,n){
    for(let i=0;i<n;i++){ const s=document.createElement('span'); s.className='spark'; s.style.left=x+'px'; s.style.top=y+'px'; s.style.setProperty('--x',(Math.random()*180-90)+'px'); s.style.setProperty('--y',(Math.random()*-160-20)+'px'); particles.appendChild(s); setTimeout(()=>s.remove(),700); }
  }
})();
