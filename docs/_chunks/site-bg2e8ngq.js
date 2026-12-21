import{be}from"./site-2c72r6tm.js";import{R,Qe}from"./site-xchmwwe1.js";import{o,e,l}from"./site-hckmh010.js";class fg extends be{constructor(t){super(t);this.sourceSystem=this.registerDataInput("sourceSystem",R),this.destinationSystem=this.registerDataInput("destinationSystem",R),this.inputCoordinates=this.registerDataInput("inputCoordinates",Qe),this.outputCoordinates=this.registerDataOutput("outputCoordinates",Qe)}_updateOutputs(t){let a=this.sourceSystem.getValue(t),n=this.destinationSystem.getValue(t),u=this.inputCoordinates.getValue(t),p=a.getWorldMatrix(),m=n.getWorldMatrix(),s=l.Matrix[0].copyFrom(m);s.invert();let r=l.Matrix[1];s.multiplyToRef(p,r);let d=this.outputCoordinates.getValue(t);e.TransformCoordinatesToRef(u,r,d)}getClassName(){return"FlowGraphTransformCoordinatesSystemBlock"}}var i=!1;function dg(){if(i)return;i=!0,o("FlowGraphTransformCoordinatesSystemBlock",fg)}
export{fg,dg};

//# debugId=268ABDCD11D6579E64756E2164756E21
//# sourceMappingURL=site-bg2e8ngq.js.map
