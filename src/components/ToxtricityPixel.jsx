import React from 'react';

const px=(x,y,w=1,h=1,fill='#000')=><rect key={`${x}-${y}-${w}-${h}-${fill}`} x={x} y={y} width={w} height={h} fill={fill}/>;

export default function ToxtricityPixel({className=''}){
  const blocks=[
    [8,0,4,1,'#b587ff'],[7,1,6,1,'#b587ff'],[6,2,8,1,'#b587ff'],
    [4,3,2,2,'#68d6ff'],[14,3,2,2,'#68d6ff'],[7,3,6,4,'#68d6ff'],
    [5,5,2,2,'#68d6ff'],[13,5,2,2,'#68d6ff'],
    [6,7,8,1,'#1f2740'],[5,8,10,2,'#1f2740'],
    [7,4,2,2,'#1f2740'],[11,4,2,2,'#1f2740'],[9,5,2,1,'#1f2740'],
    [8,4,1,1,'#ffffff'],[11,4,1,1,'#ffffff'],[8,5,1,1,'#ff5b96'],[11,5,1,1,'#ff5b96'],
    [9,6,2,1,'#ffd166'],[8,10,4,1,'#ffd166'],
    [3,9,2,2,'#b587ff'],[15,9,2,2,'#b587ff'],[2,11,2,3,'#b587ff'],[16,11,2,3,'#b587ff'],
    [5,10,2,5,'#68d6ff'],[13,10,2,5,'#68d6ff'],[7,11,6,4,'#68d6ff'],
    [6,15,2,2,'#1f2740'],[12,15,2,2,'#1f2740'],[8,15,4,3,'#1f2740'],
    [6,17,2,2,'#68d6ff'],[12,17,2,2,'#68d6ff'],[8,18,4,2,'#68d6ff'],
    [4,15,2,3,'#ff5b96'],[14,15,2,3,'#ff5b96']
  ];
  return (
    <svg className={className} viewBox="0 0 20 20" role="img" aria-label="Toxtricity en pixel art" shapeRendering="crispEdges">
      <rect width="20" height="20" fill="transparent"/>
      {blocks.map(([x,y,w,h,fill])=>px(x,y,w,h,fill))}
    </svg>
  );
}
