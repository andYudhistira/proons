import React, { useLayoutEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import Swatch from './Swatch';
if (typeof window !== 'undefined') gsap.registerPlugin(Draggable, InertiaPlugin);
import { BOARD_W, BOARD_H, MODEL_COUNT, modelLayout } from '../modelLayout';
export default function Gallery({ items, disabled, onOpen, reset }) {
 const viewport=useRef(null), plane=useRef(null), api=useRef(null), blocked=useRef(false), locked=useRef(disabled);
 locked.current=disabled;
 const photos=useMemo(()=>items.length?Array.from({length:MODEL_COUNT},(_,i)=>items[i%items.length]):[],[items]);
 useLayoutEffect(()=>{
  if(!items.length)return;
  const el=viewport.current, board=plane.current, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=0,height=0,scale=1,zoomTarget=1,min=1,max=2,drag,zoomTween,initialized=false;
  const pointers=new Map();let pinch=null;
  const bounds=()=>({minX:-Math.max(0,(BOARD_W*scale-width)/2),maxX:Math.max(0,(BOARD_W*scale-width)/2),minY:-Math.max(0,(BOARD_H*scale-height)/2),maxY:Math.max(0,(BOARD_H*scale-height)/2)});
  const updateControls=()=>{const controls=el.parentElement.querySelector('.zoom-controls');controls.querySelector('[data-out]').disabled=scale<=min+.001;controls.querySelector('[data-in]').disabled=scale>=max-.001;controls.querySelector('output').textContent=`${Math.round(scale/min*100)}%`;};
  const zoom=(next,px=width/2,py=height/2)=>{
   if(locked.current)return;
   drag?.tween?.kill(); const old=scale;scale=gsap.utils.clamp(min,max,next);
   const x=Number(gsap.getProperty(board,'x')),y=Number(gsap.getProperty(board,'y'));
   gsap.set(board,{scale,x:(px-width/2)-(px-width/2-x)*scale/old,y:(py-height/2)-(py-height/2-y)*scale/old});
   drag?.applyBounds(bounds());drag?.update();updateControls();
  };
  const stopZoom=()=>{zoomTween?.kill();zoomTarget=scale;};
  const requestZoom=(next,px,py)=>{
   if(locked.current)return;
   zoomTween?.kill();zoomTarget=gsap.utils.clamp(min,max,next);
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){zoom(zoomTarget,px,py);return;}
   const state={scale};
   zoomTween=gsap.to(state,{scale:zoomTarget,duration:.38,ease:'power3.out',onUpdate:()=>zoom(state.scale,px,py)});
  };
  const size=()=>{if(!el.clientWidth||!el.clientHeight)return;stopZoom();width=el.clientWidth;height=el.clientHeight;min=Math.max(width/BOARD_W,height/BOARD_H);max=Math.max(min,Math.min(width/250,height/325));if(!initialized){scale=Math.min(max,Math.max(min,Math.min(width/BOARD_W,height/BOARD_H)*.96*(width<650?3.4:1.85)));gsap.set(board,{x:0,y:bounds().maxY,scale});initialized=true;}else zoom(scale);zoomTarget=scale;drag?.applyBounds(bounds());updateControls();};
  size();
  drag=Draggable.create(board,{trigger:el,type:'x,y',bounds:bounds(),inertia:!reduced,minimumMovement:7,dragClickables:true,cursor:'grab',activeCursor:'grabbing',onPress(){stopZoom();blocked.current=false;},onDragStart(){blocked.current=true;el.classList.add('dragging');},onRelease(){el.classList.remove('dragging');}})[0];
  const wheel=e=>{e.preventDefault();if(!locked.current){const r=el.getBoundingClientRect();requestZoom(zoomTarget*Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top);}};
  const down=e=>{if(locked.current)return;stopZoom();pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){drag.endDrag();drag.disable();blocked.current=true;const [a,b]=[...pointers.values()];pinch={distance:Math.hypot(a.x-b.x,a.y-b.y),scale};}};
  const move=e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pinch&&pointers.size===2){const [a,b]=[...pointers.values()],r=el.getBoundingClientRect();zoom(pinch.scale*Math.hypot(a.x-b.x,a.y-b.y)/pinch.distance,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);}};
  const up=e=>{pointers.delete(e.pointerId);if(pinch&&pointers.size<2){pinch=null;zoomTarget=scale;if(!locked.current)drag.enable();blocked.current=true;}};
  el.addEventListener('wheel',wheel,{passive:false});el.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  api.current={drag,stopZoom,zoomBy:factor=>requestZoom(zoomTarget*factor),focus(index){stopZoom();drag.tween?.kill();const b=bounds(),p=modelLayout[index];gsap.set(board,{x:gsap.utils.clamp(b.minX,b.maxX,(BOARD_W/2-(p.x+p.width/2))*scale),y:gsap.utils.clamp(b.minY,b.maxY,(BOARD_H/2-(p.y+p.height/2))*scale)});drag.update();}};
  const observer=new ResizeObserver(size);observer.observe(el);
  return()=>{observer.disconnect();stopZoom();drag.kill();gsap.killTweensOf(board);el.removeEventListener('wheel',wheel);el.removeEventListener('pointerdown',down);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);api.current=null;};
 },[items,reset]);
 useLayoutEffect(()=>{if(api.current){if(disabled){api.current.stopZoom();api.current.drag.tween?.kill();api.current.drag.disable();}else api.current.drag.enable();}},[disabled,items,reset]);
 return <div className="gallery-shell"><main ref={viewport} className="gallery" aria-label="PROONS collections, drag and zoom to explore" inert={disabled?true:undefined}>
 <h1 className="sr-only">PROONS — Chef Inspired Workwear for All</h1>
 {items.length?<div ref={plane} className="model-plane">{photos.map((material,index)=><Swatch key={`${index}-${material.id}`} material={material} index={index} copy={index>=items.length} onFocus={e=>{if(index<items.length&&e.currentTarget.matches(':focus-visible')&&!e.currentTarget.dataset.restoring)api.current?.focus(index);}} onOpen={(m,target,keyboard)=>{if(keyboard||!blocked.current)onOpen(m,target);}}/>)}</div>:<div className="empty"><span>∅</span><h1>No collections found</h1><p>Try Truffle, Sage Berry, or Pomegranate.</p></div>}
 </main>{items.length>0&&<div className="zoom-controls" role="group" aria-label="Gallery zoom"><button data-out aria-label="Zoom out" onClick={()=>api.current?.zoomBy(1/1.35)}>−</button><output aria-label="Zoom level">100%</output><button data-in aria-label="Zoom in" onClick={()=>api.current?.zoomBy(1.35)}>+</button></div>}</div>;
}
