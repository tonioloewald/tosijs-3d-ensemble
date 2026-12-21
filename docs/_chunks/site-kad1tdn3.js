import{be}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";class wT extends be{constructor(t){super(t);this.config=t,this.executionFunction=this.registerDataInput("function",R),this.value=this.registerDataInput("value",R),this.result=this.registerDataOutput("result",R)}_updateOutputs(t){let e=this.executionFunction.getValue(t),u=this.value.getValue(t);if(e)this.result.setValue(e(u,t),t)}getClassName(){return"FlowGraphCodeExecutionBlock"}}
export{wT};

//# debugId=A127FB56D0127DD064756E2164756E21
//# sourceMappingURL=site-kad1tdn3.js.map
