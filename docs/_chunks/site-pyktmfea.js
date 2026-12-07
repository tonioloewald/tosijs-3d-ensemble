import{je}from"./site-p8p1gzf6.js";import{ci}from"./site-gaychhwy.js";import{ge}from"./site-scezwksr.js";import{o}from"./site-g0ddn2sr.js";class rx extends je{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new ge(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",ci),this.executionCount=this.registerDataOutput("executionCount",ci,new ge(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new ge(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function sx(){if(i)return;i=!0,o("FlowGraphDoNBlock",rx)}
export{rx,sx};

//# debugId=58831E335324CA5A64756E2164756E21
//# sourceMappingURL=site-pyktmfea.js.map
