// loop
const clock=new THREE.Clock();let by=20;
// mobile: keep the frame rate up by lowering the render resolution when frames are slow, and raising it again when there is headroom
const PF={n:0};function perfAdapt(){PF.n++}
