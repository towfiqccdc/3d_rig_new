Triplex.discharge=k=>{
 const {T,site,part,group,mesh,cyl,box,line,flange,gauge,ring,shell,flow}=k;
 const D=(id,name,loc,desc,delta)=>part(id,name,'Mud circuit',loc,desc,delta);
 const out=D('discharge','Discharge manifold','High header to standpipe','The three outlet checks deliver into this common high-pressure header. The branch to the relief device is upstream of the outlet isolation.',[1.45,.35,.35]);
 const pipes=shell(group(out),'pipe');
 const outlet=[[2.52,2.49,-1.32],[2.52,2.49,1.51],[3.68,2.49,1.51],[3.68,1.23,1.51],[4.1,1.23,1.51]];
 line(pipes,'red',outlet,.132);
 for(const z of k.lanes){
  cyl(pipes,'red',2.26,2.49,z,.143,.52,'x');flange(pipes,2.421,2.49,z,.186,'x');
 }
 for(const z of [-1.18,1.15])flange(pipes,2.52,2.49,z,.209);
 flange(pipes,4,1.23,1.51,.203,'x');
 cyl(pipes,'iron',3.68,1.73,1.51,.185,.16,'y',8);
 for(let j=0;j<3;j++){
  const a=j*Math.PI*2/3;
  box(pipes,'gold',3.68+.202*Math.cos(a),1.73,1.51+.202*Math.sin(a),.092,.084,.092);
 }
 box(out,'iron',3.68,.72,1.51,.117,.80,.16);box(out,'iron',3.68,.29,1.29,.27,.118,.73);
 const damp=D('dampener','Pulsation dampener','Above the common outlet','A gas-filled bladder compresses as a pulse arrives and expands between pulses, reducing pressure fluctuations. The top fitting is a charging connection.',[1.48,.97,-.2]);
 cyl(damp,'red',2.52,2.78,-.46,.121,.56);
 flange(damp,2.52,2.755,-.46,.213,'y');
 mesh(damp,new T.SphereGeometry(.396,site?14:32,site?10:22),'red',2.52,3.253,-.46).scale.y=1.16;
 flange(damp,2.52,3.228,-.46,.411,'y','dark');
 cyl(damp,'steel',2.52,3.739,-.46,.067,.147);cyl(damp,'black',2.52,3.827,-.46,.049,.053);
 for(const z of [-.74,-.18])box(damp,'iron',2.47,2.797,z,.17,.46,.052);
 const relief=D('relief','Pressure relief & return','Direct discharge takeoff','This separate branch has no intervening shutoff. Excess pressure opens the relief path to a dedicated return. It remains closed during the normal cycle.',[1.02,.45,-.72]);
 cyl(relief,'red',2.52,2.282,-1.32,.11,.43);
 cyl(relief,'gold',2.52,1.89,-1.32,.163,.455);flange(relief,2.52,2.077,-1.32,.197,'y','red');
 cyl(relief,'dark',2.52,1.625,-1.32,.14,.131,'y',6);
 line(relief,'iron',[[2.52,1.86,-1.32],[2.52,1.86,-1.61],[2.52,1.02,-1.61],[-3.75,1.02,-1.61]],.071);
 for(const x of [-3.52,-.34,1.94]){
  flange(relief,x,1.02,-1.61,.122,'x','iron');box(relief,'iron',x,.835,-1.61,.08,.29,.08);
 }
 const dial=D('dischargeDial','Discharge gauge','High-pressure header','Shows where delivery pressure is monitored. The dial is not a calibrated reading.',[1.46,.79,.42]);
 cyl(dial,'steel',2.52,2.778,.82,.032,.34);gauge(dial,2.52,3.06,.82);
 const iso=D('outletValve','Discharge isolation','Downstream of relief','The outlet valve is downstream of both the dampener and the direct relief branch.',[1.57,.49,.55]);
 cyl(iso,'dark',3.14,2.49,1.51,.189,.26,'x');cyl(iso,'red',3.14,2.716,1.51,.119,.27);
 cyl(iso,'steel',3.14,2.945,1.51,.031,.23);ring(iso,'red',3.14,3.052,1.51,.215,.028,'y');
 for(const a of [0,Math.PI/2])box(iso,'red',3.14,3.052,1.51,.428,.029,.028).rotation.y=a;
 if(!site){
  k.lanes.forEach((z,i)=>flow(out,[[1.769,1.42,z],[2,1.42,z],[2,2.49,z],[2.52,2.49,z],[2.52,2.49,1.51]],'orange',.052,i,'Discharge'));
  flow(out,outlet.slice(1),'orange',.066);
 }
};
