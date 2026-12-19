// Dimensions are in tank-local metres. Keep rotating components separate from the skid.
function makeTankFittings({G,E,W,TP,TB,ST,MB,DK,YL,PC,pipe}){
 const rotors=[],guns=[],fills=[],readings=[];
 const blue=0x145394,teal=0x137974,orange=0xed861f;
 const group=(g,name,x,y,z)=>{
   const obj=new THREE.Group();obj.name=name;obj.position.set(x,y,z);g.add(obj);return obj
 };
 function agitator(g,x,z){
   const drive=group(g,'Agitator drive',x,TP+.04,z);
   B(drive,.59,.075,.55,DK,0,.038,0);
   C(drive,.22,.25,.23,blue,0,.18,0,16,.55);
   C(drive,.248,.248,.046,ST,0,.31,0);
   B(drive,.15,.14,.16,blue,.205,.19,0);
   C(drive,.155,.155,.38,MB,0,.51,0,20,.5);
   for(let i=0;i<4;i++)C(drive,.174,.174,.025,blue,0,.38+i*.084,0);
   C(drive,.142,.179,.085,MB,0,.726,0);
   B(drive,.1,.15,.15,blue,.162,.53,0);
   const rotor=group(g,'Agitator rotor',x,0,z);rotors.push(rotor);
   C(rotor,.043,.043,TP-.45,ST,0,(TP+.55)/2,0,16,.74);
   C(rotor,.093,.093,.21,YL,0,TP-.18,0);
   C(rotor,.118,.118,.2,blue,0,.59,0);
   for(let i=0;i<4;i++){
     const arm=group(rotor,'Blade',0,.59,0);arm.rotation.y=i*Math.PI/2;
     B(arm,.39,.028,.18,ST,.282,0,0,.65).rotation.x=.58;
   }
 }
 function compartment(g,n,i,a,b,c){
   const depth=c[2],len=a-b-.1,mid=(a+b)/2;
   const mud=B(g,3,depth,len,c[3],0,TB+.04+depth/2,mid,.02,.85);
   mud.name='Mud volume';fills.push(mud);
   readings.push({n,i,depth,volume:3*len*depth});
   if(i){
     // Central overflow notch in the partition.
     const crest=Math.min(1.94,depth+.02);
     B(g,3.12,crest,.1,PC,0,TB+.04+crest/2,a);
     for(const side of [-1,1])B(g,1.19,2.29-crest,.1,PC,side*.965,TB+.04+(2.29+crest)/2,a);
   }
   const east=n<4;
   const hx=n===1?(i===0?-.38:.94):n===2?-.39:east?-.92:.6;
   const hz=n===1?[b+.38,b+.5,a-.54][i]:n===2?[a-.38,a-.61,a-.44][i]:n===5&&i===0?b+.58:mid;
   const hatch=group(g,'Inspection cover',hx,TP+.047,hz);
   B(hatch,.59,.026,.56,DK);B(hatch,.53,.025,.50,ST,0,.022,0);
   for(const s of [-1,1])B(hatch,.12,.042,.056,PC,s*.17,.036,-.234);
   B(hatch,.2,.025,.04,DK,0,.048,.14);
   const sx=n===1?1.32:east?-1.31:1.3;
   const sz=n===1&&i===0?a-.44:n===2?[a-1.26,a-.61,a-1.05][i]:a-.55;
   const sensor=group(g,'Level sensor',sx,TP+.04,sz);
   C(sensor,.13,.13,.05,ST,0,.025,0);
   C(sensor,.075,.09,.19,teal,0,.135,0);
   C(sensor,.094,.094,.075,orange,0,.25,0);
   C(sensor,.055,.066,.14,DK,0,-.07,0);
   B(sensor,.08,.06,.07,PC,-.09,.18,0);
   const side=east?1:-1;
   const dz=n===5&&i===1?b+.64:mid+.43;
   const drain=group(g,'Bottom drain',side*1.58,.49,dz);
   drain.rotation.y=side*Math.PI/2;
   C(drain,.088,.088,.47,PC,0,0,.22).rotation.x=Math.PI/2;
   for(const z of [.10,.36])C(drain,.135,.135,.046,ST,0,0,z).rotation.x=Math.PI/2;
   B(drain,.21,.21,.18,teal,0,0,.23);
   C(drain,.026,.026,.22,ST,0,.18,.23);
   B(drain,.27,.04,.045,orange,.095,.3,.23);
   C(drain,.104,.104,.04,DK,0,0,.46).rotation.x=Math.PI/2;
 }
 function gun(g,side,z){
   const x=side*1.23;
   const base=group(g,'Mud gun',x,0,z);
   C(base,.054,.054,.88,teal,0,2.72,0);
   C(base,.126,.126,.065,ST,0,TP+.065,0);
   C(base,.083,.083,.16,DK,0,3.04,0);
   B(base,.15,.12,.14,teal,0,2.86,0);
   B(base,.045,.04,.21,orange,0,2.94,.09);
   const swivel=group(base,'Mud gun swivel',0,0,0);
   swivel.userData.side=side;guns.push(swivel);
   C(swivel,.06,.06,2.59,ST,0,1.925,0);
   B(swivel,.36,.048,.05,YL,.12,3.21,0);
   pipe(swivel,[[0,.74,0],[0,.61,0],[.14,.5,0],[.32,.5,0]],.064,teal);
   C(swivel,.047,.085,.16,orange,.36,.5,0).rotation.z=-Math.PI/2;
 }
 function manifold(){
   const g=G('tank5'),x=W-1.23,xx=E+1.23;
   pipe(g,[[x,2.28,-7.8],[x,2.28,-29.6]],.055,teal);
   pipe(g,[[x,2.28,-26.25],[xx,2.28,-26.25]],.055,teal);
   pipe(g,[[xx,2.28,-20.65],[xx,2.28,-29.6]],.055,teal);
 }
 function drive(t){
   for(const rotor of rotors)rotor.rotation.y=t*2.9;
   guns.forEach((swivel,i)=>swivel.rotation.y=(swivel.userData.side>0?Math.PI:0)+1.1*Math.sin(.87*t+i*.73));
 }
 function cutaway(on){for(const mud of fills)mud.visible=!on}
 return {agitator,compartment,gun,manifold,drive,cutaway,readings};
}

// The same compartment depths generate both the mud mesh and the PVT readout.
function buildPitMonitor({G,E,TP,DK,ST},readings){
 const panel=G('pvt',E+1.27,TP+.04,-24.9);
 panel.rotation.y=Math.PI/2;
 B(panel,.56,.055,.4,DK,0,.028,0);
 C(panel,.058,.058,1.07,ST,0,.55,0);
 B(panel,1.12,.84,.22,0x324554,0,1.39,0);
 B(panel,1.18,.045,.36,DK,0,1.83,.04);
 const canvas=document.createElement('canvas');canvas.width=900;canvas.height=630;
 const ctx=canvas.getContext('2d');
 const rows=readings.map(r=>['T'+r.n+' / '+(r.i+1),r.depth.toFixed(2),r.volume.toFixed(1)]);
 const total=readings.reduce((sum,r)=>sum+r.volume,0).toFixed(1);
 ctx.fillStyle='#081e2b';ctx.fillRect(0,0,900,630);
 function text(s,x,y,size,color='#effaff'){
   ctx.font='bold '+size+'px system-ui';ctx.fillStyle=color;ctx.fillText(s,x,y)
 }
 text('PIT VOLUME TOTALIZER',28,55,39);text('SIMULATION',678,52,26,'#ffd269');
 text('TANK / CELL',28,110,24);text('LEVEL (m)',535,110,24);text('VOL. (m³)',720,110,24);
 rows.forEach(([name,depth,vol],i)=>{
   const y=151+43*i;
   text(name,28,y,28);text(depth,554,y,28);text(vol,749,y,28);
   ctx.fillStyle='#213e50';ctx.fillRect(206,y-19,285,16);
   ctx.fillStyle='#48dfbd';ctx.fillRect(206,y-19,285*Number(depth)/2.4,16)
 });
 text('ALL COMPARTMENTS',28,602,31,'#70e3cb');text(total+' m³',663,602,33);
 const texture=new THREE.CanvasTexture(canvas);texture.encoding=THREE.sRGBEncoding;
 const screen=add(panel,new THREE.PlaneGeometry(1.04,.728),new THREE.MeshBasicMaterial({map:texture}),0,1.39,.113);
 screen.castShadow=false;
 panel.userData.volume=Number(total);
 return '<p><b>Simulated total across all tanks</b> '+total+' m³</p><table style="width:100%;text-align:left;font-variant-numeric:tabular-nums"><thead><tr><th>Tank / cell</th><th>Level (m)</th><th>Vol. (m³)</th></tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(value=>'<td>'+value+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
