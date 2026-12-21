import{be}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class b_ extends be{constructor(e){super(e);this.config=e,this.value=this.registerDataOutput("value",R,e.initialValue)}_updateOutputs(e){let a=this.config.variable;if(e.hasVariable(a))this.value.setValue(e.getVariable(a),e)}serialize(e){super.serialize(e),e.config.variable=this.config.variable}getClassName(){return"FlowGraphGetVariableBlock"}}var r=!1;function S_(){if(r)return;r=!0,o("FlowGraphGetVariableBlock",b_)}
export{b_,S_};

//# debugId=6A90F00423EC0C6464756E2164756E21
//# sourceMappingURL=site-e3c8fada.js.map
