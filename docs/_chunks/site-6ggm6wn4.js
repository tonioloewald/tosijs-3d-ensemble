import{be}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";class IT extends be{constructor(t){super(t);this.config=t,this.executionFunction=this.registerDataInput("function",R),this.value=this.registerDataInput("value",R),this.result=this.registerDataOutput("result",R)}_updateOutputs(t){let e=this.executionFunction.getValue(t),u=this.value.getValue(t);if(e)this.result.setValue(e(u,t),t)}getClassName(){return"FlowGraphCodeExecutionBlock"}}
export{IT};

//# debugId=63254E4AA9CD11FC64756E2164756E21
//# sourceMappingURL=site-6ggm6wn4.js.map
