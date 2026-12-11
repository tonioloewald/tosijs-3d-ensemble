import{be}from"./site-m9r7enxn.js";import{A,li}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class ag extends be{constructor(t){super(t);this.functionName=this.registerDataInput("functionName",li),this.object=this.registerDataInput("object",A),this.context=this.registerDataInput("context",A,null),this.output=this.registerDataOutput("output",A)}_updateOutputs(t){let i=this.functionName.getValue(t),n=this.object.getValue(t),s=this.context.getValue(t);if(n&&i){let e=n[i];if(e&&typeof e==="function")this.output.setValue(e.bind(s),t)}}getClassName(){return"FlowGraphFunctionReference"}}var r=!1;function lg(){if(r)return;r=!0,o("FlowGraphFunctionReference",ag)}
export{ag,lg};

//# debugId=ACA49CD8DAD6436064756E2164756E21
//# sourceMappingURL=site-83jgqnbz.js.map
