(()=>{
  const gate=document.getElementById('postcard-gate'), envelope=document.getElementById('postcard-envelope'), seal=document.getElementById('postcard-open'), song=document.getElementById('postcard-song'), toggle=document.getElementById('postcard-song-toggle'), enter=document.getElementById('postcard-enter'), hint=document.getElementById('postcard-hint');
  const rest=[document.querySelector('body > header'),document.getElementById('diary'),document.getElementById('diary-nav')].filter(Boolean);
  const opt=new URL(location.href);opt.searchParams.set('count','off');document.getElementById('postcard-optout').href=opt.href;
  if(new URL(location.href).searchParams.get('count')==='off')document.querySelector('.postcard-privacy').textContent='Anonymous counting is disabled for this page.';
  document.body.classList.add('postcard-active');rest.forEach(el=>el.inert=true);
  song.addEventListener('play',()=>{toggle.textContent='Ⅱ Pause song';toggle.setAttribute('aria-pressed','true')});
  const paused=()=>{toggle.textContent='♫ Play song';toggle.setAttribute('aria-pressed','false')};
  song.addEventListener('pause',paused);song.addEventListener('ended',paused);
  const play=()=>{if(song.ended)song.currentTime=0;song.play().catch(()=>{paused();hint.hidden=false;hint.textContent='Tap Play song to hear the postcard music.'})};
  seal.addEventListener('click',()=>{
    envelope.classList.add('opened');seal.hidden=true;document.getElementById('postcard-letter').hidden=false;document.getElementById('postcard-controls').hidden=false;hint.hidden=true;play();toggle.focus({preventScroll:true});
  });
  toggle.addEventListener('click',()=>{if(song.paused)play();else song.pause()});
  function close(){song.pause();song.currentTime=0;gate.hidden=true;document.body.classList.remove('postcard-active');rest.forEach(el=>el.inert=false);document.getElementById('begin').focus({preventScroll:true});window.scrollTo(0,0)}
  enter.addEventListener('click',()=>{close();document.getElementById('begin').click()});document.getElementById('postcard-skip').addEventListener('click',close);
  gate.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
})();
