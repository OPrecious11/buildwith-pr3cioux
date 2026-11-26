(() => {
  'use strict';
  const lab=document.getElementById('component-lab');
  const motion=document.getElementById('motion-lab');
  if (!lab || !motion) return;
  const $=(id)=>document.getElementById(id);
  const sample=$('component-example');
  const fields=['component-label','component-color','component-ink','component-radius','component-style','component-state'];
  function readability(a,b) {
    const lum=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
    const values=[lum(a),lum(b)].sort((a,b)=>b-a);return ((values[0]+.05)/(values[1]+.05)).toFixed(1);
  }
  function updateButton() {
    const label=$('component-label').value.trim()||'Explore project';
    const color=$('component-color').value,ink=$('component-ink').value;
    const radius=$('component-radius').value,style=$('component-style').value,state=$('component-state').value;
    sample.textContent=state==='loading'?'Loading…':label;
    sample.style.background=style==='outline'?'transparent':color;
    sample.style.borderColor=color;sample.style.color=style==='outline'?color:ink;sample.style.borderRadius=radius+'px';
    sample.disabled=state!=='default';sample.style.opacity=state==='disabled'?'.45':'1';
    $('component-radius-value').textContent=radius+'px';$('component-contrast').textContent=style==='outline'?'Outline style · test against your surface':'Text contrast · '+readability(color,ink)+':1';
    $('component-status').textContent='';
  }
  lab.querySelector("form").addEventListener("submit", event => event.preventDefault());
  fields.forEach(id=>$(id).addEventListener('input',updateButton));
  async function copy(text,status) {try{await navigator.clipboard.writeText(text);status.textContent='CSS copied.';}catch(_){status.textContent=text;}}
  $('component-copy').addEventListener('click',()=>copy('background: '+sample.style.background+';\ncolor: '+sample.style.color+';\nborder: 2px solid '+sample.style.borderColor+';\nborder-radius: '+sample.style.borderRadius+';\npadding: 12px 24px;',$('component-status')));
  $('component-reset').addEventListener('click',()=>{lab.querySelector('form').reset();updateButton();});
  sample.addEventListener('click',()=>{$('component-status').textContent='Button pressed.';});
  const curves={ease:[.25,.1,.25,1],linear:[0,0,1,1],'ease-in':[.42,0,1,1],'ease-out':[0,0,.58,1],'ease-in-out':[.42,0,.58,1],spring:[.18,.85,.35,1.25]};
  const ball=$('motion-ball'),track=$('motion-track');let animation;
  function updateMotion() {
    const [x1,y1,x2,y2]=curves[$('motion-easing').value];const ms=$('motion-duration').value;
    $('motion-duration-value').textContent=ms+'ms';
    $('motion-path').setAttribute('d',`M 10 106 C ${10+100*x1} ${106-90*y1}, ${10+100*x2} ${106-90*y2}, 110 16`);
    $('motion-css').textContent=`cubic-bezier(${[x1,y1,x2,y2].join(', ')}) · ${ms}ms`;
    $('motion-status').textContent='';animation?.cancel();
  }
  $('motion-easing').addEventListener('change',updateMotion);$('motion-duration').addEventListener('input',updateMotion);
  $('motion-play').addEventListener('click',()=>{
    animation?.cancel();
    const distance=Math.max(0,track.clientWidth-ball.offsetWidth-16);
    const easing='cubic-bezier('+curves[$('motion-easing').value].join(',')+')';
    const duration=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:Number($('motion-duration').value);
    animation=ball.animate([{transform:'translateX(0px)'},{transform:'translateX('+distance+'px)'}],{duration,easing,fill:'forwards'});
    $('motion-status').textContent='Preview played.';
  });
  $('motion-copy').addEventListener('click',()=>copy('transition: transform '+$('motion-duration').value+'ms cubic-bezier('+curves[$('motion-easing').value].join(', ')+');',$('motion-status')));
  updateButton();updateMotion();
})();
