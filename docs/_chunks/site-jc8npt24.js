import{be}from"./site-m9r7enxn.js";import{A,He}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class l_ extends be{constructor(t){super(t);this.condition=this.registerDataInput("condition",He),this.onTrue=this.registerDataInput("onTrue",A),this.onFalse=this.registerDataInput("onFalse",A),this.output=this.registerDataOutput("output",A)}_updateOutputs(t){let i=this.condition.getValue(t);this.output.setValue(i?this.onTrue.getValue(t):this.onFalse.getValue(t),t)}getClassName(){return"FlowGraphConditionalBlock"}}var e=!1;function c_(){if(e)return;e=!0,o("FlowGraphConditionalBlock",l_)}
export{l_,c_};

//# debugId=A881326C9A0B63A864756E2164756E21
//# sourceMappingURL=site-jc8npt24.js.map
