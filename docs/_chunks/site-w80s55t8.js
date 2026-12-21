import{be}from"./site-2c72r6tm.js";import{R,ui}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class a_ extends be{constructor(t){super(t);this.functionName=this.registerDataInput("functionName",ui),this.object=this.registerDataInput("object",R),this.context=this.registerDataInput("context",R,null),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.functionName.getValue(t),n=this.object.getValue(t),s=this.context.getValue(t);if(n&&i){let e=n[i];if(e&&typeof e==="function")this.output.setValue(e.bind(s),t)}}getClassName(){return"FlowGraphFunctionReference"}}var r=!1;function l_(){if(r)return;r=!0,o("FlowGraphFunctionReference",a_)}
export{a_,l_};

//# debugId=5E583141AA18AD9564756E2164756E21
//# sourceMappingURL=site-w80s55t8.js.map
