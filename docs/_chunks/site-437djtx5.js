import{Zt}from"./site-6a2b5k0m.js";import{He}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class C_ extends Zt{constructor(e){super(e);this.onOn=this._registerSignalOutput("onOn"),this.onOff=this._registerSignalOutput("onOff"),this.value=this.registerDataOutput("value",He)}_execute(e,l){let t=e._getExecutionVariable(this,"value",typeof this.config?.startValue==="boolean"?!this.config.startValue:!1);if(t=!t,e._setExecutionVariable(this,"value",t),this.value.setValue(t,e),t)this.onOn._activateSignal(e);else this.onOff._activateSignal(e)}getClassName(){return"FlowGraphFlipFlopBlock"}}var i=!1;function E_(){if(i)return;i=!0,o("FlowGraphFlipFlopBlock",C_)}
export{C_,E_};

//# debugId=91D10E7C7A78D53064756E2164756E21
//# sourceMappingURL=site-437djtx5.js.map
