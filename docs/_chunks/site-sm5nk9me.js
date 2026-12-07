import{be}from"./site-p8p1gzf6.js";import{A}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class b_ extends be{constructor(e){super(e);this.config=e,this.value=this.registerDataOutput("value",A,e.initialValue)}_updateOutputs(e){let a=this.config.variable;if(e.hasVariable(a))this.value.setValue(e.getVariable(a),e)}serialize(e){super.serialize(e),e.config.variable=this.config.variable}getClassName(){return"FlowGraphGetVariableBlock"}}var r=!1;function S_(){if(r)return;r=!0,o("FlowGraphGetVariableBlock",b_)}
export{b_,S_};

//# debugId=447D3165E06DECF764756E2164756E21
//# sourceMappingURL=site-sm5nk9me.js.map
