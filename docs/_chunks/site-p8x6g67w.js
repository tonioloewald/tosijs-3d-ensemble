import{be}from"./site-0qcp10b6.js";import{R,ai}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class t_ extends be{constructor(t){super(t);this.functionName=this.registerDataInput("functionName",ai),this.object=this.registerDataInput("object",R),this.context=this.registerDataInput("context",R,null),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.functionName.getValue(t),n=this.object.getValue(t),s=this.context.getValue(t);if(n&&i){let e=n[i];if(e&&typeof e==="function")this.output.setValue(e.bind(s),t)}}getClassName(){return"FlowGraphFunctionReference"}}var r=!1;function i_(){if(r)return;r=!0,o("FlowGraphFunctionReference",t_)}
export{t_,i_};

//# debugId=63DA5B39457991DE64756E2164756E21
//# sourceMappingURL=site-p8x6g67w.js.map
