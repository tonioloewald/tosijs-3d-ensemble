import{be}from"./site-m9r7enxn.js";import{A,Qe}from"./site-gaychhwy.js";import{o,e,l}from"./site-g0ddn2sr.js";class f_ extends be{constructor(t){super(t);this.sourceSystem=this.registerDataInput("sourceSystem",A),this.destinationSystem=this.registerDataInput("destinationSystem",A),this.inputCoordinates=this.registerDataInput("inputCoordinates",Qe),this.outputCoordinates=this.registerDataOutput("outputCoordinates",Qe)}_updateOutputs(t){let a=this.sourceSystem.getValue(t),n=this.destinationSystem.getValue(t),u=this.inputCoordinates.getValue(t),p=a.getWorldMatrix(),m=n.getWorldMatrix(),s=l.Matrix[0].copyFrom(m);s.invert();let r=l.Matrix[1];s.multiplyToRef(p,r);let d=this.outputCoordinates.getValue(t);e.TransformCoordinatesToRef(u,r,d)}getClassName(){return"FlowGraphTransformCoordinatesSystemBlock"}}var i=!1;function d_(){if(i)return;i=!0,o("FlowGraphTransformCoordinatesSystemBlock",f_)}
export{f_,d_};

//# debugId=AA9D7EF222D6E95364756E2164756E21
//# sourceMappingURL=site-xjb6xdz2.js.map
