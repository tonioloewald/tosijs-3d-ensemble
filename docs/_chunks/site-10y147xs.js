import{be}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class bg extends be{constructor(e){super(e);this.config=e,this.value=this.registerDataOutput("value",R,e.initialValue)}_updateOutputs(e){let a=this.config.variable;if(e.hasVariable(a))this.value.setValue(e.getVariable(a),e)}serialize(e){super.serialize(e),e.config.variable=this.config.variable}getClassName(){return"FlowGraphGetVariableBlock"}}var r=!1;function Sg(){if(r)return;r=!0,o("FlowGraphGetVariableBlock",bg)}
export{bg,Sg};

//# debugId=FD08489EB73D865164756E2164756E21
//# sourceMappingURL=site-10y147xs.js.map
