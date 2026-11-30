import{Ye}from"./site-0qcp10b6.js";import{li}from"./site-k39ttcq6.js";import{_e}from"./site-9z7c1q2b.js";import{o}from"./site-wb5mhmd7.js";class Zg extends Ye{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new _e(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",li),this.executionCount=this.registerDataOutput("executionCount",li,new _e(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new _e(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function Kg(){if(i)return;i=!0,o("FlowGraphDoNBlock",Zg)}
export{Zg,Kg};

//# debugId=4C25E18B5170499564756E2164756E21
//# sourceMappingURL=site-q4n61wtn.js.map
