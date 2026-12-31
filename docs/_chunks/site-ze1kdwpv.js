import{si}from"./site-fxscyhfm.js";import{je}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class Fx extends si{constructor(e){super(e);this.onOn=this._registerSignalOutput("onOn"),this.onOff=this._registerSignalOutput("onOff"),this.value=this.registerDataOutput("value",je)}_execute(e,l){let t=e._getExecutionVariable(this,"value",typeof this.config?.startValue==="boolean"?!this.config.startValue:!1);if(t=!t,e._setExecutionVariable(this,"value",t),this.value.setValue(t,e),t)this.onOn._activateSignal(e);else this.onOff._activateSignal(e)}getClassName(){return"FlowGraphFlipFlopBlock"}}var i=!1;function kx(){if(i)return;i=!0,o("FlowGraphFlipFlopBlock",Fx)}
export{Fx,kx};

//# debugId=1583CEFD3EFBB92F64756E2164756E21
//# sourceMappingURL=site-ze1kdwpv.js.map
