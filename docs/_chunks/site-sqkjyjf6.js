import{je}from"./site-6a2b5k0m.js";import{F}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class Z_ extends je{constructor(t){super(t);this.count=this.registerDataOutput("count",F),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function K_(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",Z_)}
export{Z_,K_};

//# debugId=68AE09A1FD5903FB64756E2164756E21
//# sourceMappingURL=site-sqkjyjf6.js.map
