import{Zt}from"./site-2c72r6tm.js";import{He}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Cg extends Zt{constructor(e){super(e);this.onOn=this._registerSignalOutput("onOn"),this.onOff=this._registerSignalOutput("onOff"),this.value=this.registerDataOutput("value",He)}_execute(e,l){let t=e._getExecutionVariable(this,"value",typeof this.config?.startValue==="boolean"?!this.config.startValue:!1);if(t=!t,e._setExecutionVariable(this,"value",t),this.value.setValue(t,e),t)this.onOn._activateSignal(e);else this.onOff._activateSignal(e)}getClassName(){return"FlowGraphFlipFlopBlock"}}var i=!1;function Eg(){if(i)return;i=!0,o("FlowGraphFlipFlopBlock",Cg)}
export{Cg,Eg};

//# debugId=AA6F3DA190D7E8CE64756E2164756E21
//# sourceMappingURL=site-7etnnvpd.js.map
