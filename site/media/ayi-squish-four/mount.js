// 8937 room adapter. Imports the renderer only near this one hobbies tile.
(()=>{
  'use strict';
  const src=new URL('widget.js',document.currentScript.src).href;
  const seen=new WeakSet(), watched=new Map();
  const selector='.hb section.wide .wg[data-w="radar"]';
  let bundle=null;
  function load(){
    if(customElements.get('ayi-squish'))return Promise.resolve();
    if(!bundle)bundle=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=src;
      script.onload=()=>customElements.get('ayi-squish')?resolve():reject(Error('组件未注册'));
      script.onerror=()=>reject(Error('未加载捏捏组件'));
      document.head.appendChild(script);
    }).catch(error=>{bundle=null;throw error;});
    return bundle;
  }
  function isOurTile(section,radar){
    return section?.isConnected&&!section.closest('#panel[aria-hidden="true"]')&&section.contains(radar)&&
      section.querySelector(':scope > .hbh h4')?.textContent.includes('探索新鲜事')&&
      radar.querySelector('.radwrap, #radtxt');
  }
  async function attach(radar){
    const section=radar.closest('section.wide');
    if(!isOurTile(section,radar)||seen.has(radar))return;
    seen.add(radar);
    try{await load();}
    catch(error){seen.delete(radar);console.warn('[ayi-squish]',error);return;}
    if(!isOurTile(section,radar)||section.querySelector('ayi-squish'))return;
    const replaced=[section.querySelector(':scope > .hbh'),section.querySelector(':scope > p'),radar].filter(Boolean);
    const old=replaced.map(el=>[el,el.style.getPropertyValue('display'),el.style.getPropertyPriority('display')]);
    const before=['--hbg','background-color'].map(prop=>[prop,section.style.getPropertyValue(prop),section.style.getPropertyPriority(prop)]);
    const widget=document.createElement('ayi-squish');
    // Leave the original nodes in place so existing room listeners remain valid.
    function revert(){
      widget.remove();
      for(const [el,value,priority] of old)el.style.setProperty('display',value,priority);
      for(const [prop,value,priority] of before)section.style.setProperty(prop,value,priority);
    }
    widget.addEventListener('squish-error',()=>queueMicrotask(revert),{once:true});
    for(const [el] of old)el.style.setProperty('display','none','important');
    section.style.setProperty('--hbg','#F2E6D5');
    section.style.setProperty('background-color','#F2E6D5');
    widget.style.cssText='flex:1 0 auto;align-self:stretch;width:100%;min-width:0;';
    section.appendChild(widget);
  }
  const io=window.IntersectionObserver?new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){
      io.unobserve(e.target);
      watched.delete(e.target);
      attach(e.target);
    }
  },{rootMargin:'180px'}):null;
  function scan(){
    for(const el of watched.keys())if(!el.isConnected){io.unobserve(el);watched.delete(el);}
    for(const el of document.querySelectorAll(selector)){
      if(seen.has(el)||watched.has(el)||!isOurTile(el.closest('section.wide'),el))continue;
      if(!io){attach(el);continue;}
      watched.set(el,true);
      io.observe(el);
    }
  }
  const updates=new MutationObserver(changes=>{
    for(const change of changes){
      if(change.target.nodeType===1&&change.target.closest('.hb section.wide')){scan();return;}
      for(const n of change.addedNodes)if(n.nodeType===1&&(n.matches('.hb, section.wide')||n.querySelector(selector+', .hb'))){scan();return;}
      if(watched.size&&change.removedNodes.length)for(const el of watched.keys())if(!el.isConnected){scan();return;}
    }
  });
  updates.observe(document.body,{childList:true,subtree:true});
  scan();
})();
