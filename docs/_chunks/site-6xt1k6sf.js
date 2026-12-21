import{Zt}from"./site-6a2b5k0m.js";import{He}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class X_ extends Zt{constructor(e){super(e);this.condition=this.registerDataInput("condition",He),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function $_(){if(t)return;t=!0,o("FlowGraphBranchBlock",X_)}
export{X_,$_};

//# debugId=8D512BA2D4F8DEF064756E2164756E21
//# sourceMappingURL=site-6xt1k6sf.js.map
