(() => {
  'use strict';
  const base = location.pathname.includes('/case-studies/') ? '../' : '';
  const entries = [
    ['Home','Portfolio','index.html#hero','home introduction'],
    ['Selected work','Portfolio','index.html#work','projects featured work'],
    ['Project archive','Portfolio','projects.html','all designs mobile websites archive'],
    ['Moovable','Case study','case-studies/moovable.html','logistics product owner'],
    ['Moovable Rider App','Case study','case-studies/moovable.html#rider-app','mobile app delivery screens'],
    ['KEDAILIDA','Case study','case-studies/kedailida.html','concept art illustration studio'],
    ['Venueri','Case study','case-studies/venueri.html','host app venue booking'],
    ['CRIB','Case study','case-studies/crib.html','proptech rent'],
    ['Interactive prototypes','Explore','prototypes.html','demo walkthrough click through'],
    ['Graphic design gallery','Explore','index.html#gallery','posters sports artwork'],
    ['Design Lab','Explore','index.html#playground','colors typography buttons animations css'],
    ['Product leadership','About','index.html#leadership','product owner strategy'],
    ['About','Portfolio','index.html#about','experience resume'],
    ['Experience','Portfolio','index.html#resume','cv career'],
    ['Writing','Portfolio','index.html#blog','articles']
  ];
  const header = document.querySelector('.header-actions, .case-header__actions');
  if (!header) return;
  const trigger = document.createElement('button');
  trigger.type='button'; trigger.className='command-trigger'; trigger.setAttribute('aria-label','Search portfolio');
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>Search</span><kbd>⌘ K</kbd>';
  header.insertBefore(trigger, header.firstChild);
  const dialog = document.createElement('dialog');
  dialog.className='command-dialog'; dialog.setAttribute('aria-label','Search portfolio');
  dialog.innerHTML='<div class="command-dialog__header"><input id="command-input" type="search" placeholder="Find a project or section…" aria-label="Search projects and sections" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list"><button type="button" class="command-dialog__close" aria-label="Close search">Esc</button></div><ul class="command-results" id="command-results" role="listbox"></ul><div class="command-footer"><kbd>↑ ↓</kbd> Select · <kbd>Enter</kbd> Open · <kbd>Esc</kbd> Close</div>';
  document.body.append(dialog);
  const input=dialog.querySelector('input'), list=dialog.querySelector('ul');
  let results=[], selected=0, opener;
  function go(index) {
    if (!results[index]) return;
    const href=base+results[index][2]; dialog.close();
    location.href=href;
  }
  function select(index) {
    if (!results.length) return;
    selected=Math.max(0,Math.min(index,results.length-1));
    const items=[...list.querySelectorAll('[role="option"]')];
    items.forEach((item,i)=>item.setAttribute('aria-selected',String(i===selected)));
    input.setAttribute('aria-activedescendant',items[selected].id);
    items[selected].scrollIntoView({block:'nearest'});
  }
  function render() {
    const words=input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    results=entries.filter(entry=>words.every(word=>entry.join(' ').toLowerCase().includes(word)));
    list.replaceChildren();
    input.removeAttribute('aria-activedescendant');
    if (!results.length) { const empty=document.createElement('li'); empty.className='command-empty'; empty.textContent='No matching pages.'; list.append(empty); return; }
    results.forEach((entry,i)=>{
      const li=document.createElement('li'); li.setAttribute('role','presentation');
      const button=document.createElement('button'); button.type='button'; button.id='command-result-'+i;
      button.setAttribute('role','option'); button.tabIndex=-1;
      const label=document.createElement('span'), group=document.createElement('small');label.textContent=entry[0];group.textContent=entry[1];
      button.append(label,group);button.addEventListener('click',()=>go(i));li.append(button);list.append(li);
    });
    select(0);
  }
  function open() {
    if (dialog.open || document.querySelector('dialog[open]')) return;
    opener=document.activeElement; input.value=''; dialog.showModal(); document.body.classList.add('modal-open'); render(); input.focus();
  }
  trigger.addEventListener('click',open);
  dialog.querySelector('button').addEventListener('click',()=>dialog.close());
  input.addEventListener('input',render);
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'){event.preventDefault();select(selected+1);}
    if(event.key==='ArrowUp'){event.preventDefault();select(selected-1);}
    if(event.key==='Enter'&&event.target===input){event.preventDefault();go(selected);}
  });
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');opener?.focus({preventScroll:true});});
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
  });
  document.addEventListener('keydown',event=>{
    if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();open();}
  });
  document.documentElement.classList.add('command-ready');
})();
