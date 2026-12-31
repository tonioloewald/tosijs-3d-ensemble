import{Te}from"./site-fxscyhfm.js";import{R,je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Sx extends Te{constructor(t){super(t);this.condition=this.registerDataInput("condition",je),this.onTrue=this.registerDataInput("onTrue",R),this.onFalse=this.registerDataInput("onFalse",R),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.condition.getValue(t);this.output.setValue(i?this.onTrue.getValue(t):this.onFalse.getValue(t),t)}getClassName(){return"FlowGraphConditionalBlock"}}var e=!1;function yx(){if(e)return;e=!0,o("FlowGraphConditionalBlock",Sx)}
export{Sx,yx};

//# debugId=AA4FD5B271ED068564756E2164756E21
//# sourceMappingURL=site-eebtzd7e.js.map
