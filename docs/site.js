(() => {
  const byId = id => document.getElementById(id);
  const screens = {'6':[1072,1448],'6.8':[1236,1648],'7':[1264,1680]};
  const books = {western:[168,259], manga:[112,174]};
  const setRect = (id,x,y,w,h) => {const el=byId(id); for(const [k,v] of Object.entries({x,y,width:w,height:h})) el.setAttribute(k,v);};
  function render(){
    let [dw,dh] = screens[byId('screen').value].map(n=>n*25.4/300);
    const [pw,ph] = books[byId('book').value];
    const half = byId('mode').value === 'half';
    if(half) [dw,dh]=[dh,dw];
    const sourceH=half?ph/2:ph;
    const scale=Math.min(dw/pw,dh/sourceH), aw=pw*scale, ah=sourceH*scale;
    byId('percent').textContent=Math.round(scale*100)+'%';
    byId('lettering').textContent=(8*scale).toFixed(1)+' pt';
    byId('fitted').textContent=aw.toFixed(1)+' × '+ah.toFixed(1)+' mm';
    const factor=.89, base=245, px=78-pw*factor/2, py=base-ph*factor;
    setRect('paper',px,py,pw*factor,ph*factor);
    const gx=240-dw*factor/2,gy=base-dh*factor, ax=240-aw*factor/2,ay=gy+(dh-ah)*factor/2;
    setRect('glass',gx,gy,dw*factor,dh*factor);setRect('art',ax,ay,aw*factor,ah*factor);
    const w=aw*factor,h=ah*factor; const rects=byId('panels').querySelectorAll('rect');
    const layouts=[[.05,.04,.90,.41],[.05,.49,.43,.27],[.52,.49,.43,.27],[.05,.80,.90,.16]];
    layouts.forEach(([x,y,a,b],i)=>{for(const [k,v] of Object.entries({x:ax+x*w,y:ay+y*h,width:a*w,height:b*h}))rects[i].setAttribute(k,v);});
  }
  byId('scale-form').addEventListener('change',render);render();
})();