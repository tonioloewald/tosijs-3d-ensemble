import{Ke}from"./site-fxscyhfm.js";import{k}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class wv extends Ke{constructor(t){super(t);this.count=this.registerDataInput("count",k),this.reset=this._registerSignalInput("reset"),this.currentCount=this.registerDataOutput("currentCount",k)}_execute(t,u){if(u===this.reset){t._setExecutionVariable(this,"debounceCount",0);return}let i=this.count.getValue(t),e=t._getExecutionVariable(this,"debounceCount",0)+1;if(this.currentCount.setValue(e,t),t._setExecutionVariable(this,"debounceCount",e),e>=i)this.out._activateSignal(t),t._setExecutionVariable(this,"debounceCount",0)}getClassName(){return"FlowGraphDebounceBlock"}}var r=!1;function Iv(){if(r)return;r=!0,o("FlowGraphDebounceBlock",wv)}
export{wv,Iv};

//# debugId=E541DC7A35762AD864756E2164756E21
//# sourceMappingURL=site-ahs8q6n1.js.map
