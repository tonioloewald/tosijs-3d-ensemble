import{be}from"./site-6a2b5k0m.js";import{R,Qe}from"./site-s4cb0bgv.js";import{o,e,l}from"./site-8c7vjb6c.js";class f_ extends be{constructor(t){super(t);this.sourceSystem=this.registerDataInput("sourceSystem",R),this.destinationSystem=this.registerDataInput("destinationSystem",R),this.inputCoordinates=this.registerDataInput("inputCoordinates",Qe),this.outputCoordinates=this.registerDataOutput("outputCoordinates",Qe)}_updateOutputs(t){let a=this.sourceSystem.getValue(t),n=this.destinationSystem.getValue(t),u=this.inputCoordinates.getValue(t),p=a.getWorldMatrix(),m=n.getWorldMatrix(),s=l.Matrix[0].copyFrom(m);s.invert();let r=l.Matrix[1];s.multiplyToRef(p,r);let d=this.outputCoordinates.getValue(t);e.TransformCoordinatesToRef(u,r,d)}getClassName(){return"FlowGraphTransformCoordinatesSystemBlock"}}var i=!1;function d_(){if(i)return;i=!0,o("FlowGraphTransformCoordinatesSystemBlock",f_)}
export{f_,d_};

//# debugId=567C940CD52D83EF64756E2164756E21
//# sourceMappingURL=site-c4ax6v2k.js.map
