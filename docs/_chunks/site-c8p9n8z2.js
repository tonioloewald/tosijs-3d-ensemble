import{be}from"./site-y2pdn8y9.js";import{R}from"./site-qj82jh99.js";class RT extends be{constructor(t){super(t);this.config=t,this.executionFunction=this.registerDataInput("function",R),this.value=this.registerDataInput("value",R),this.result=this.registerDataOutput("result",R)}_updateOutputs(t){let e=this.executionFunction.getValue(t),u=this.value.getValue(t);if(e)this.result.setValue(e(u,t),t)}getClassName(){return"FlowGraphCodeExecutionBlock"}}
export{RT};

//# debugId=0455D4423A92E5B864756E2164756E21
//# sourceMappingURL=site-c8p9n8z2.js.map
