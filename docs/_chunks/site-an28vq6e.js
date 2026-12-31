import{Te}from"./site-fxscyhfm.js";import{R,Je}from"./site-2ej4p9gq.js";import{o,e,l}from"./site-73szdbrm.js";class Ex extends Te{constructor(t){super(t);this.sourceSystem=this.registerDataInput("sourceSystem",R),this.destinationSystem=this.registerDataInput("destinationSystem",R),this.inputCoordinates=this.registerDataInput("inputCoordinates",Je),this.outputCoordinates=this.registerDataOutput("outputCoordinates",Je)}_updateOutputs(t){let a=this.sourceSystem.getValue(t),n=this.destinationSystem.getValue(t),u=this.inputCoordinates.getValue(t),p=a.getWorldMatrix(),m=n.getWorldMatrix(),s=l.Matrix[0].copyFrom(m);s.invert();let r=l.Matrix[1];s.multiplyToRef(p,r);let d=this.outputCoordinates.getValue(t);e.TransformCoordinatesToRef(u,r,d)}getClassName(){return"FlowGraphTransformCoordinatesSystemBlock"}}var i=!1;function Rx(){if(i)return;i=!0,o("FlowGraphTransformCoordinatesSystemBlock",Ex)}
export{Ex,Rx};

//# debugId=DCE96479A11EB2FB64756E2164756E21
//# sourceMappingURL=site-an28vq6e.js.map
