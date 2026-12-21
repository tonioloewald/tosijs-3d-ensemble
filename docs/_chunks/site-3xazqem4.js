import{be}from"./site-6a2b5k0m.js";import{R,ui}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class ag extends be{constructor(t){super(t);this.functionName=this.registerDataInput("functionName",ui),this.object=this.registerDataInput("object",R),this.context=this.registerDataInput("context",R,null),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.functionName.getValue(t),n=this.object.getValue(t),s=this.context.getValue(t);if(n&&i){let e=n[i];if(e&&typeof e==="function")this.output.setValue(e.bind(s),t)}}getClassName(){return"FlowGraphFunctionReference"}}var r=!1;function lg(){if(r)return;r=!0,o("FlowGraphFunctionReference",ag)}
export{ag,lg};

//# debugId=FFEC97754B1082C264756E2164756E21
//# sourceMappingURL=site-3xazqem4.js.map
