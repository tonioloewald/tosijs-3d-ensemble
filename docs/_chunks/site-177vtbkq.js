import{Te}from"./site-fxscyhfm.js";import{R}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Dx extends Te{constructor(e){super(e);this.config=e,this.value=this.registerDataOutput("value",R,e.initialValue)}_updateOutputs(e){let a=this.config.variable;if(e.hasVariable(a))this.value.setValue(e.getVariable(a),e)}serialize(e){super.serialize(e),e.config.variable=this.config.variable}getClassName(){return"FlowGraphGetVariableBlock"}}var r=!1;function Lx(){if(r)return;r=!0,o("FlowGraphGetVariableBlock",Dx)}
export{Dx,Lx};

//# debugId=02E286E6F2E7C5D064756E2164756E21
//# sourceMappingURL=site-177vtbkq.js.map
