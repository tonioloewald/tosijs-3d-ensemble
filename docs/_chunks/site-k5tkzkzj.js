import{Ke}from"./site-fxscyhfm.js";import{vi}from"./site-2ej4p9gq.js";import{xe}from"./site-3ta1nvn4.js";import{o}from"./site-73szdbrm.js";class Nx extends Ke{constructor(t={}){super(t);this.config=t,this.config.startIndex=t.startIndex??new xe(0),this.reset=this._registerSignalInput("reset"),this.maxExecutions=this.registerDataInput("maxExecutions",vi),this.executionCount=this.registerDataOutput("executionCount",vi,new xe(0))}_execute(t,s){if(s===this.reset)this.executionCount.setValue(this.config.startIndex,t);else{let e=this.executionCount.getValue(t);if(e.value<this.maxExecutions.getValue(t).value)this.executionCount.setValue(new xe(e.value+1),t),this.out._activateSignal(t)}}getClassName(){return"FlowGraphDoNBlock"}}var i=!1;function Bx(){if(i)return;i=!0,o("FlowGraphDoNBlock",Nx)}
export{Nx,Bx};

//# debugId=6F289B114A81EFCD64756E2164756E21
//# sourceMappingURL=site-k5tkzkzj.js.map
