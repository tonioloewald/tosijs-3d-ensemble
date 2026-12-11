import{jt}from"./site-m9r7enxn.js";import{He}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class C_ extends jt{constructor(e){super(e);this.onOn=this._registerSignalOutput("onOn"),this.onOff=this._registerSignalOutput("onOff"),this.value=this.registerDataOutput("value",He)}_execute(e,l){let t=e._getExecutionVariable(this,"value",typeof this.config?.startValue==="boolean"?!this.config.startValue:!1);if(t=!t,e._setExecutionVariable(this,"value",t),this.value.setValue(t,e),t)this.onOn._activateSignal(e);else this.onOff._activateSignal(e)}getClassName(){return"FlowGraphFlipFlopBlock"}}var i=!1;function E_(){if(i)return;i=!0,o("FlowGraphFlipFlopBlock",C_)}
export{C_,E_};

//# debugId=4D13AE982E21ADCF64756E2164756E21
//# sourceMappingURL=site-pr2vba9k.js.map
