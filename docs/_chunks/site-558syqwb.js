import{Ye}from"./site-y2pdn8y9.js";import{li}from"./site-qj82jh99.js";import{_e}from"./site-yr8a5zmj.js";import{o}from"./site-gpsp10qn.js";class Zg extends Ye{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new _e(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",li),this.executionCount=this.registerDataOutput("executionCount",li,new _e(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new _e(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function Kg(){if(i)return;i=!0,o("FlowGraphDoNBlock",Zg)}
export{Zg,Kg};

//# debugId=4C25E18B5170499564756E2164756E21
//# sourceMappingURL=site-558syqwb.js.map
