import{Ye}from"./site-y2pdn8y9.js";import{F}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class Yg extends Ye{constructor(t){super(t);this.count=this.registerDataInput("count",F),this.reset=this._registerSignalInput("reset"),this.currentCount=this.registerDataOutput("currentCount",F)}_execute(t,u){if(u===this.reset){t._setExecutionVariable(this,"debounceCount",0);return}let i=this.count.getValue(t),e=t._getExecutionVariable(this,"debounceCount",0)+1;if(this.currentCount.setValue(e,t),t._setExecutionVariable(this,"debounceCount",e),e>=i)this.out._activateSignal(t),t._setExecutionVariable(this,"debounceCount",0)}getClassName(){return"FlowGraphDebounceBlock"}}var r=!1;function jg(){if(r)return;r=!0,o("FlowGraphDebounceBlock",Yg)}
export{Yg,jg};

//# debugId=03D0FD5518E4623464756E2164756E21
//# sourceMappingURL=site-dw631qkm.js.map
