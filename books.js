// x = thickness, y = height, z = depth. Quad vertices in texture order TL TR BR BL.
function mesh(title){
 const faces=[],w=.166,h=.5,d=.345
 function quad(material,...v){faces.push({material,v})}
 function box(a,b,c,e,f,g,m){
 const A=[a,e,g],B=[b,e,g],C=[b,c,g],D=[a,c,g],E=[a,e,f],F=[b,e,f],G=[b,c,f],H=[a,c,f]
 quad(m[0],A,B,C,D);quad(m[1],B,F,G,C);quad(m[2],E,A,D,H);quad(m[3],F,E,H,G)
 quad(m[4],E,F,B,A);quad(m[4],D,C,G,H)
 }
 let base='04-'+title+'-',p='04-page-edges',r=base+'rim'
 box(-w+.016,w-.016,-.484,.484,-d+.018,d-.04,[p,p,p,p,p])
 for(let sign of [-1,1]){
 let x=sign*(w-.008)
 box(x-.008,x+.008,-h,h,-d,d-.025,[r,sign>0?base+'front':r,sign<0?base+'back':r,r,r])
 }
 // arched spine with continuous UV and closed ends
 const edge=u=>[-w+2*w*u,d-.025+.036*Math.sin(Math.PI*u)]
 for(let i=0;i<24;i++){
 let u=i/24,t=(i+1)/24,[a,z]=edge(u),[b,k]=edge(t)
 quad(base+'spine',[a,h,z],[b,h,k],[b,-h,k],[a,-h,z])
 Object.assign(faces.at(-1),{u,t})
 for(let y of [h,-h]){let pts=[[a,y,d-.04],[b,y,d-.04],[b,y,k],[a,y,z]];quad(r,...(y>0?pts:pts.reverse()))}
 }
 quad(r,[w,h,d-.04],[-w,h,d-.04],[-w,-h,d-.04],[w,-h,d-.04])
 return faces
}
if(typeof module!='undefined')module.exports=mesh
function renderBook(cv,title,angle,scale=1){
 let ctx=cv.getContext('2d'),c=Math.cos(angle),s=Math.sin(angle),q=.095,l=Math.sqrt(1-q*q)
 let proj=([x,y,z])=>{let t=z*c-x*s;return [(x*c+z*s)*scale+cv.width/2,cv.height/2+(-y*l+t*q)*scale,(t*l+y*q)*scale]}
 let fs=mesh(title).map(f=>({...f,v:f.v.map(proj)})).sort((a,b)=>a.v.reduce((x,v)=>x+v[2],0)-b.v.reduce((x,v)=>x+v[2],0))
 ctx.clearRect(0,0,cv.width,cv.height)
 for(let {v:[a,b,c,d],material:m,u=0,t=1} of fs){
 let x=b[0]-a[0],y=b[1]-a[1],j=d[0]-a[0],k=d[1]-a[1]
 if(x*k-y*j<=.001)continue
 let img=textures[m],shade=m.endsWith('rim')?.23:m.endsWith('spine')?.02+.18*Math.abs(u-.5):.04
 ctx.save();ctx.setTransform(x,y,j,k,a[0],a[1]);let pad=.54/Math.hypot(x,y)
 if(img&&m.endsWith("edges")){ctx.translate(1,0);ctx.rotate(Math.PI/2)}if(img){ctx.drawImage(img,u*img.width,0,(t-u)*img.width,img.height,-pad,0,1+pad*2,1)}
 else{ctx.fillStyle=colors[titles.indexOf(title)];ctx.fillRect(-pad,0,1+pad*2,1)}
 ctx.fillStyle='rgba(65,38,12,'+shade+')';ctx.fillRect(0,0,1,1);ctx.restore()
 }
}
