import{Yt}from"./site-ywfdzccj.js";import{He}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class xg extends Yt{constructor(e){super(e);this.onOn=this._registerSignalOutput("onOn"),this.onOff=this._registerSignalOutput("onOff"),this.value=this.registerDataOutput("value",He)}_execute(e,l){let t=e._getExecutionVariable(this,"value",typeof this.config?.startValue==="boolean"?!this.config.startValue:!1);if(t=!t,e._setExecutionVariable(this,"value",t),this.value.setValue(t,e),t)this.onOn._activateSignal(e);else this.onOff._activateSignal(e)}getClassName(){return"FlowGraphFlipFlopBlock"}}var i=!1;function vg(){if(i)return;i=!0,o("FlowGraphFlipFlopBlock",xg)}
export{xg,vg};

//# debugId=9BD45F3F7E1B2C8A64756E2164756E21
//# sourceMappingURL=site-drb37wm3.js.map
