import{je}from"./site-2c72r6tm.js";import{hi}from"./site-xchmwwe1.js";import{_e}from"./site-468nj35s.js";import{o}from"./site-hckmh010.js";class rx extends je{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new _e(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",hi),this.executionCount=this.registerDataOutput("executionCount",hi,new _e(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new _e(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function sx(){if(i)return;i=!0,o("FlowGraphDoNBlock",rx)}
export{rx,sx};

//# debugId=CF5BFC58F4D0E9BD64756E2164756E21
//# sourceMappingURL=site-kkde8fpm.js.map
