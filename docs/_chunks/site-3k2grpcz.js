import{je}from"./site-p8p1gzf6.js";import{F}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class Z_ extends je{constructor(t){super(t);this.count=this.registerDataOutput("count",F),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function K_(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",Z_)}
export{Z_,K_};

//# debugId=68AE09A1FD5903FB64756E2164756E21
//# sourceMappingURL=site-3k2grpcz.js.map
