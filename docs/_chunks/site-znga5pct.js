import{Te}from"./site-fxscyhfm.js";import{R,xi}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class xg extends Te{constructor(t){super(t);this.functionName=this.registerDataInput("functionName",xi),this.object=this.registerDataInput("object",R),this.context=this.registerDataInput("context",R,null),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.functionName.getValue(t),n=this.object.getValue(t),s=this.context.getValue(t);if(n&&i){let e=n[i];if(e&&typeof e==="function")this.output.setValue(e.bind(s),t)}}getClassName(){return"FlowGraphFunctionReference"}}var r=!1;function vg(){if(r)return;r=!0,o("FlowGraphFunctionReference",xg)}
export{xg,vg};

//# debugId=C7552A00110DB74E64756E2164756E21
//# sourceMappingURL=site-znga5pct.js.map
