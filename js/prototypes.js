(() => {
  'use strict';
  const paths={
    rider:{
      title:'Moovable Rider App',link:'case-studies/moovable.html#rider-app',
      steps:[
        ['home','Go online','Begin from the rider dashboard, where availability and trip activity are visible.','Go online'],
        ['offer','Review a sample trip','Review the pickup location, distance and estimated fare before accepting or declining.','Accept trip'],
        ['pickup','Head to pickup','The rider sees the route and arrival action. Advance to the pickup confirmation.','Arrived at pickup'],
        ['pickup-proof','Capture pickup evidence','The next action is gated by a photo. Simulate taking a pickup photo.','Capture photo'],
        ['pickup-photo','Review the evidence','Review the sample image and start the delivery once satisfied.','Start delivery'],
        ['destination','Arrive at destination','Follow the delivery route, then move to proof of delivery.','Arrived at destination'],
        ['delivery-proof','Capture delivery evidence','Simulate attaching an image to complete the proof requirement.','Capture photo'],
        ['delivery-photo','Confirm delivery','Review the delivery evidence and confirm the sample trip.','Confirm delivery'],
        ['complete','Delivery complete','Review the trip summary, earnings and rating in the original completion design.','Restart journey']
      ]
    },
    venueri:{
      title:'Venueri Host App',link:'case-studies/venueri.html#designs',
      steps:[
        ['dashboard','Review pending requests','The host dashboard places time-sensitive requests first, so the next action is clear.','Review request'],
        ['message','Clarify the booking','The host can message a guest before approval. Simulate clarifying the booking details.','Continue to booking'],
        ['bookings','Confirm the booking','Review booking status and the confirmation action in the original design.','Confirm booking'],
        ['bookings','Booking reviewed','The booking management experience keeps upcoming, paid, cancelled and historical records together.','Restart journey']
      ]
    }
  };
  const $=id=>document.getElementById(id);
  const tabs=[...document.querySelectorAll('[data-prototype]')];
  let project=location.hash==='#venueri'?'venueri':'rider',step=0,declined=false;
  const previewImages = Object.entries(paths).flatMap(([key, path]) => path.steps.map(([file]) => 'assets/images/projects/'+key+'/'+file+'.webp'));
  [...new Set(previewImages)].forEach(src => { const preloaded = new Image(); preloaded.src = src; });
  function render(){
    const path=paths[project], [file,title,description,action]=path.steps[step];
    const isDeclined=declined&&project==='rider';
    const image=$('proto-image');
    image.src='assets/images/projects/'+project+'/'+(isDeclined?'home':file)+'.webp';
    image.alt=path.title+' — '+(isDeclined?'Availability dashboard':title);
    if(project==='rider'){image.width=585;image.height=1266;}else{image.removeAttribute('width');image.removeAttribute('height');}
    document.querySelector('.proto-stage__screen').dataset.project=project;
    $('proto-title').textContent=isDeclined?'Trip declined':title;
    $('proto-description').textContent=isDeclined?'The rider returns to the dashboard and can wait for a different request.':description;
    $('proto-action').textContent=isDeclined?'Restart journey':action;
    $('proto-alt').hidden=!(project==='rider'&&step===1&&!declined);
    $('proto-back').disabled=step===0&&!declined;
    $('proto-step').textContent=isDeclined?'Trip declined':'Step '+(step+1)+' / '+path.steps.length;
    $('proto-progress').style.width=((step+1)/path.steps.length*100)+'%';
    $('proto-case').href=path.link;
    $('proto-case').textContent='Read the '+path.title+' case study';
    tabs.forEach(tab=>tab.setAttribute('aria-pressed',String(tab.dataset.prototype===project)));
    $('proto-status').textContent='';
  }
  function reset(){step=0;declined=false;render();}
  tabs.forEach(tab=>tab.addEventListener('click',()=>{project=tab.dataset.prototype;history.replaceState(null,'','#'+project);reset();}));
  $('proto-action').addEventListener('click',()=>{if(declined||step===paths[project].steps.length-1){reset();return;}step++;render();});
  $('proto-alt').addEventListener('click',()=>{declined=true;render();});
  $('proto-back').addEventListener('click',()=>{if(declined){declined=false;}else{step=Math.max(0,step-1);}render();});
  $('proto-restart').addEventListener('click',reset);
  window.addEventListener('hashchange',()=>{if(location.hash==='#rider'||location.hash==='#venueri'){project=location.hash.slice(1);reset();}});
  render();
})();
