import{Ke}from"./site-fxscyhfm.js";import{k}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Rv extends Ke{constructor(t){super(t);this.count=this.registerDataOutput("count",k),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function Av(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",Rv)}
export{Rv,Av};

//# debugId=E9D90DF95E9CC12964756E2164756E21
//# sourceMappingURL=site-2796yjng.js.map
