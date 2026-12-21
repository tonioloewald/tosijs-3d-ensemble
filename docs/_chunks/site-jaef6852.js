import{be}from"./site-6a2b5k0m.js";import{R,He}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class l_ extends be{constructor(t){super(t);this.condition=this.registerDataInput("condition",He),this.onTrue=this.registerDataInput("onTrue",R),this.onFalse=this.registerDataInput("onFalse",R),this.output=this.registerDataOutput("output",R)}_updateOutputs(t){let i=this.condition.getValue(t);this.output.setValue(i?this.onTrue.getValue(t):this.onFalse.getValue(t),t)}getClassName(){return"FlowGraphConditionalBlock"}}var e=!1;function c_(){if(e)return;e=!0,o("FlowGraphConditionalBlock",l_)}
export{l_,c_};

//# debugId=B28F87726377429064756E2164756E21
//# sourceMappingURL=site-jaef6852.js.map
