// Three beveled solids in object space. Reproject each face when the camera moves.
function stackViewer(canvas, spread, reset) {
  const ctx = canvas.getContext('2d');
  let yaw = -.68, pitch = .55, drag;
  const ring = [];
  for (let corner=0; corner<4; corner++) {
    const a=corner*Math.PI/2;
    const cx=Math.sign(Math.cos(a+.7))*.83, cz=Math.sign(Math.sin(a+.7))*.83;
    for(let j=0;j<=10;j++){
      const t=a+j*Math.PI/20;
      ring.push([cx+.17*Math.cos(t),cz+.17*Math.sin(t)]);
    }
  }
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=w*ratio;canvas.height=h*ratio;
    ctx.scale(ratio,ratio);
    const spacing=.29+.0045*Number(spread.value);
    const scale=Math.min(w/3.25,h/(3.15+spacing*.65));
    const c=Math.cos(yaw),s=Math.sin(yaw),a=Math.cos(pitch),b=Math.sin(pitch);
    function point(x,y,z){
      const depth=z*c-x*s;
      return [w/2+scale*(x*c+z*s),h/2+scale*(depth*b-y*a),depth*a+y*b];
    }
    const faces=[];
    function face(points,fill,stroke,width=.6,glow=0,closed=true){
      faces.push({points,fill,stroke,width,glow,closed});
    }
    const accent=getComputedStyle(document.documentElement).getPropertyValue('--lime').trim();
    const line=(points,color,width,glow=0)=>face(points,null,color,width,glow,false);
    const order=[-1,0,1].sort((x,y)=>(x-y)*b);
    for(const layer of order){
      const y=layer*spacing, core=layer===0;
      const path=(offset,r)=>ring.map(([x,z])=>point(x*r,y+offset,z*r));
      const loops=[path(-.132,.967),path(-.093,1),path(.093,1),path(.132,.967)];
      const front=b>=0?3:0;
      const surface=ctx.createLinearGradient(w*.22,h*.12,w*.8,h*.82);
      surface.addColorStop(0,core?'#ffffff':'#5a6457');
      surface.addColorStop(.34,core?accent:'#1b211e');
      surface.addColorStop(.73,core?accent:'#080d0a');
      surface.addColorStop(1,core?'#fafdf0':'#434941');
      face(loops[front],surface,core?'white':accent,1.5,core?18:4);
      for(let j=0;j<3;j++)for(let i=0;i<ring.length;i++){
        const next=(i+1)%ring.length;
        const q=[loops[j][i],loops[j][next],loops[j+1][next],loops[j+1][i]];
        const [u,v,t]=q;
        if((v[0]-u[0])*(t[1]-u[1])-(v[1]-u[1])*(t[0]-u[0])<=0)continue;
        const ang=Math.atan2(v[1]-u[1],v[0]-u[0]);
        const light=.5+.5*Math.sin(ang*2+1);
        const color=core?accent:'hsl(114 10% '+(7+light*(j===1?19:56))+'%)';
        face(q,color,color,1);
        if(core)face(q,'rgba(0,0,0,'+(.42*(1-light))+')',null);
        if(j!==1)line(j===0?[u,v]:[q[2],q[3]],core?'white':accent,1.1,core?10:2);
      }
      const side=b>=0?1:-1;
      const map=(x,z)=>point(x,y+side*.136,z*side);
      if(!core){
        line([...path(side*.136,.88),path(side*.136,.88)[0]],'#a8bc995e',1);
        for(let i=-3;i<=3;i++){
          const x=i*.15;
          line([map(x,.86),map(x,.75),map(x+.048,.70)],accent,1);
          line([map(x,-.86),map(x,-.75),map(x-.048,-.70)],accent,1);
        }
        for(const stroke of [[[-.34,-.26],[-.62,0],[-.34,.26]],[[.34,-.26],[.62,0],[.34,.26]],[[.13,-.38],[-.13,.38]]]){
          line(stroke.map(p=>map(...p)),'white',scale*.089,12);
        }
      }
      for(const f of faces){
        ctx.beginPath();
        f.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
        if(f.closed)ctx.closePath();
        ctx.shadowColor=accent;ctx.shadowBlur=f.glow*ratio;
        if(f.fill){ctx.fillStyle=f.fill;ctx.fill()}
        if(f.stroke){ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=f.stroke;ctx.lineWidth=f.width;ctx.stroke()}
      }
      faces.length=0;
    }
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,pitch]};
  canvas.onpointermove=e=>{if(!drag)return;yaw=drag[2]+(e.clientX-drag[0])*.012;pitch=drag[3]+(e.clientY-drag[1])*.012;draw()};
  canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>drag=null;
  canvas.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();yaw+=e.key==='ArrowLeft'?-.15:e.key==='ArrowRight'?.15:0;
    pitch+=e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;draw();
  };
  spread.oninput=draw;
  reset.onclick=()=>{yaw=-.68;pitch=.55;spread.value=65;draw()};
  const observer=new ResizeObserver(draw);observer.observe(canvas);draw();
  return ()=>observer.disconnect();
}
