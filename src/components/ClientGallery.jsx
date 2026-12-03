import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { mediaClients } from '../mediaContent';
import { clientCover } from '../mediaAssets';
import MediaPhoto from './MediaPhoto';
if (typeof window !== 'undefined') gsap.registerPlugin(Draggable, InertiaPlugin);

// A scroll-driven wall of independent vertical columns, inspired by the supplied Works reference.
export default function ClientGallery({ disabled, onOpen }) {
  const viewport=useRef(null), api=useRef(null), blocked=useRef(false), locked=useRef(disabled);
  locked.current=disabled;
  useLayoutEffect(()=>{
    const el=viewport.current, proxy=document.createElement('div');
    const columns=[...el.querySelectorAll('.client-column')];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const cards=columns.map(column=>[...column.children].map(card=>{
      const img=card.querySelector('.media-photo img');
      return {card,img,setY:gsap.quickSetter(card,'y','px'),setImageY:img?gsap.quickSetter(img,'yPercent'):null};
    }));
    let heights=[], speeds=[], drag, target=0;
    const render=()=>{
      const y=Number(gsap.getProperty(proxy,'y'));
      cards.forEach((column,col)=>{
        const height=heights[col],period=height*mediaClients.length;
        column.forEach(({setY,setImageY},row)=>{
          const position=gsap.utils.wrap(-height,period-height,row*height+y*speeds[col]);
          setY(position);
          setImageY?.(reduced.matches?0:gsap.utils.clamp(-4,4,(position/el.clientHeight)*8-2));
        });
      });
    };
    const resize=()=>{
      const mobile=el.clientWidth<=650;
      heights=columns.map((_,i)=>el.clientHeight*(mobile?1:[.7,.77,.67][i]));
      speeds=mobile?[1,1,1]:[1,.88,1.12];
      cards.forEach((column,col)=>column.forEach(({card,img})=>{
        gsap.set(card,{height:heights[col]});
        if(img)gsap.set(img,{scale:reduced.matches?1:1.08});
      }));
      render();
    };
    resize();
    const stop=()=>{drag?.tween?.kill();gsap.killTweensOf(proxy);target=Number(gsap.getProperty(proxy,'y'));};
    drag=Draggable.create(proxy,{trigger:el,type:'y',inertia:!reduced.matches,minimumMovement:8,dragClickables:true,cursor:'grab',activeCursor:'grabbing',onPress(){stop();blocked.current=false;},onDragStart(){blocked.current=true;el.classList.add('dragging');},onDrag:render,onThrowUpdate:render,onRelease(){el.classList.remove('dragging');}})[0];
    const move=(delta,immediate=false)=>{
      drag.tween?.kill();
      if(!gsap.isTweening(proxy))target=Number(gsap.getProperty(proxy,'y'));
      target+=delta;
      const update=()=>{drag.update();render();};
      if(immediate||reduced.matches){gsap.killTweensOf(proxy);gsap.set(proxy,{y:target});update();}
      else gsap.to(proxy,{y:target,duration:.65,ease:'power3.out',overwrite:true,onUpdate:update});
    };
    const wheel=e=>{
      if(locked.current||e.ctrlKey)return;
      const rect=el.getBoundingClientRect();
      // Let the document reach the grid first; page scrolling remains available outside it.
      if(rect.top<0||rect.bottom>innerHeight+1)return;
      e.preventDefault();blocked.current=false;
      const unit=e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1;
      move(-(e.deltaY||e.deltaX)*unit);
    };
    const key=e=>{if(locked.current||!['ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();move((e.key==='ArrowDown'?-1:1)*heights[0]*.6);};
    el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('keydown',key);
    const observer=new ResizeObserver(resize);observer.observe(el);
    const preferenceChanged=()=>{stop();drag.vars.inertia=!reduced.matches;resize();};
    reduced.addEventListener('change',preferenceChanged);
    api.current={drag,stop,focus(row){stop();move((el.clientHeight-heights[0])/2-row*heights[0]-Number(gsap.getProperty(proxy,'y')),true);}};
    return()=>{observer.disconnect();stop();drag.kill();el.removeEventListener('wheel',wheel);el.removeEventListener('keydown',key);reduced.removeEventListener('change',preferenceChanged);api.current=null;};
  },[]);
  useLayoutEffect(()=>{if(!api.current)return;if(disabled){api.current.stop();api.current.drag.disable();}else api.current.drag.enable();},[disabled]);

  return <div className="client-gallery">
    <div ref={viewport} className="client-viewport" aria-label="Our clients, scroll or drag vertically to explore">
      {[0,1,2].map(col=><div className="client-column" key={col}>{mediaClients.map((_,row)=>{
        const client=mediaClients[(row+col)%mediaClients.length];
        return <button className="client-card" key={client.id} tabIndex={col===0?0:-1} aria-hidden={col!==0||undefined} aria-label={`View ${client.name} portfolio`} onFocus={e=>{if(col===0&&e.currentTarget.matches(':focus-visible')&&!e.currentTarget.dataset.restoring)api.current?.focus(row);}} onClick={e=>{if(e.detail===0||!blocked.current)onOpen(client,e.currentTarget);}}>
          <MediaPhoto photo={clientCover(client)} sizes="(max-width: 650px) 100vw, 33vw"/>
          <span className="client-caption">{client.name}</span>
          <span className="client-view" aria-hidden="true">View ↗</span>
        </button>;
      })}</div>)}
    </div>
    <div className="client-gallery-controls"><p><span className="client-explore-hint">Scroll or drag to explore</span><span className="client-hint-separator" aria-hidden="true">·</span><span className="client-view-hint">Click a brand to view</span></p><button onClick={()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}>Back to updates ↑</button></div>
  </div>;
}
