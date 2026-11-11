import React from 'react';
import { modelLayout } from '../modelLayout';
export default function Swatch({ material, index, copy, onOpen, onFocus }) {
 const position = modelLayout[index];
 return <button className="model-photo" data-index={index} tabIndex={copy ? -1 : 0} aria-hidden={copy || undefined} aria-label={`Lihat ${material.label}, pose ${material.pose}`} onClick={e => onOpen(material,e.currentTarget,e.detail === 0)} onFocus={onFocus} style={{left:position.x,top:position.y,width:position.width,height:position.height}}><img src={material.image} alt="" draggable="false"/></button>;
}
