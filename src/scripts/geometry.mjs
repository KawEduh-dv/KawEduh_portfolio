const anchors={
 top_left:[0,0],top_middle:[.5,0],top_right:[1,0],
 left_middle:[0,.5],center:[.5,.5],right_middle:[1,.5],
 bottom_left:[0,1],bottom_middle:[.5,1],bottom_right:[1,1],
};
export function calculateAnchor(values){
 const from=anchors[values.anchor_from], to=anchors[values.anchor_to];
 const numbers=[values.parentW,values.parentH,values.childW,values.childH,values.offsetX,values.offsetY].map(Number);
 if(!Object.hasOwn(anchors,values.anchor_from)||!Object.hasOwn(anchors,values.anchor_to)||numbers.some(n=>!Number.isFinite(n)))throw new TypeError('Invalid geometry');
 const [pw,ph,cw,ch,x,y]=numbers;
 return [pw*from[0]-cw*to[0]+x,ph*from[1]-ch*to[1]+y];
}