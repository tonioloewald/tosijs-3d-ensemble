import{be}from"./site-ywfdzccj.js";import{R}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class pg extends be{constructor(e){super(e);this.config=e,this.value=this.registerDataOutput("value",R,e.initialValue)}_updateOutputs(e){let a=this.config.variable;if(e.hasVariable(a))this.value.setValue(e.getVariable(a),e)}serialize(e){super.serialize(e),e.config.variable=this.config.variable}getClassName(){return"FlowGraphGetVariableBlock"}}var r=!1;function mg(){if(r)return;r=!0,o("FlowGraphGetVariableBlock",pg)}
export{pg,mg};

//# debugId=7E3472F2A986ACE364756E2164756E21
//# sourceMappingURL=site-1m8vnecm.js.map
