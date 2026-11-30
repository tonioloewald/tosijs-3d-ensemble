import{be}from"./site-0qcp10b6.js";import{R,je}from"./site-k39ttcq6.js";import{o,e,l}from"./site-wb5mhmd7.js";class og extends be{constructor(t){super(t);this.sourceSystem=this.registerDataInput("sourceSystem",R),this.destinationSystem=this.registerDataInput("destinationSystem",R),this.inputCoordinates=this.registerDataInput("inputCoordinates",je),this.outputCoordinates=this.registerDataOutput("outputCoordinates",je)}_updateOutputs(t){let a=this.sourceSystem.getValue(t),n=this.destinationSystem.getValue(t),u=this.inputCoordinates.getValue(t),p=a.getWorldMatrix(),m=n.getWorldMatrix(),s=l.Matrix[0].copyFrom(m);s.invert();let r=l.Matrix[1];s.multiplyToRef(p,r);let d=this.outputCoordinates.getValue(t);e.TransformCoordinatesToRef(u,r,d)}getClassName(){return"FlowGraphTransformCoordinatesSystemBlock"}}var i=!1;function ag(){if(i)return;i=!0,o("FlowGraphTransformCoordinatesSystemBlock",og)}
export{og,ag};

//# debugId=553C6D12EDD63A0A64756E2164756E21
//# sourceMappingURL=site-myry6b8s.js.map
