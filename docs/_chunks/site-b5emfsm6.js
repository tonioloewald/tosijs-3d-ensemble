import{je}from"./site-2c72r6tm.js";import{F}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Jg extends je{constructor(t){super(t);this.count=this.registerDataInput("count",F),this.reset=this._registerSignalInput("reset"),this.currentCount=this.registerDataOutput("currentCount",F)}_execute(t,u){if(u===this.reset){t._setExecutionVariable(this,"debounceCount",0);return}let i=this.count.getValue(t),e=t._getExecutionVariable(this,"debounceCount",0)+1;if(this.currentCount.setValue(e,t),t._setExecutionVariable(this,"debounceCount",e),e>=i)this.out._activateSignal(t),t._setExecutionVariable(this,"debounceCount",0)}getClassName(){return"FlowGraphDebounceBlock"}}var r=!1;function ex(){if(r)return;r=!0,o("FlowGraphDebounceBlock",Jg)}
export{Jg,ex};

//# debugId=C04ABB45D7A8BAC264756E2164756E21
//# sourceMappingURL=site-b5emfsm6.js.map
