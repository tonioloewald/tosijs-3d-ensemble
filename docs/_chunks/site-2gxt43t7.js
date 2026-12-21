import{je}from"./site-6a2b5k0m.js";import{hi}from"./site-s4cb0bgv.js";import{ge}from"./site-mmp92cx0.js";import{o}from"./site-8c7vjb6c.js";class rx extends je{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new ge(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",hi),this.executionCount=this.registerDataOutput("executionCount",hi,new ge(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new ge(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function sx(){if(i)return;i=!0,o("FlowGraphDoNBlock",rx)}
export{rx,sx};

//# debugId=A219736BC531AE2964756E2164756E21
//# sourceMappingURL=site-2gxt43t7.js.map
