import{je}from"./site-p8p1gzf6.js";import{F}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class J_ extends je{constructor(t){super(t);this.count=this.registerDataInput("count",F),this.reset=this._registerSignalInput("reset"),this.currentCount=this.registerDataOutput("currentCount",F)}_execute(t,u){if(u===this.reset){t._setExecutionVariable(this,"debounceCount",0);return}let i=this.count.getValue(t),e=t._getExecutionVariable(this,"debounceCount",0)+1;if(this.currentCount.setValue(e,t),t._setExecutionVariable(this,"debounceCount",e),e>=i)this.out._activateSignal(t),t._setExecutionVariable(this,"debounceCount",0)}getClassName(){return"FlowGraphDebounceBlock"}}var r=!1;function ex(){if(r)return;r=!0,o("FlowGraphDebounceBlock",J_)}
export{J_,ex};

//# debugId=F6522DFFA11332A664756E2164756E21
//# sourceMappingURL=site-1qkqhhbg.js.map
