import{jt}from"./site-m9r7enxn.js";import{He}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class $_ extends jt{constructor(e){super(e);this.condition=this.registerDataInput("condition",He),this.onTrue=this._registerSignalOutput("onTrue"),this.onFalse=this._registerSignalOutput("onFalse")}_execute(e){if(this.condition.getValue(e))this.onTrue._activateSignal(e);else this.onFalse._activateSignal(e)}getClassName(){return"FlowGraphBranchBlock"}}var t=!1;function X_(){if(t)return;t=!0,o("FlowGraphBranchBlock",$_)}
export{$_,X_};

//# debugId=33355DC659BA002264756E2164756E21
//# sourceMappingURL=site-jar768j7.js.map
