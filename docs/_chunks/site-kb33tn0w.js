import{Ye}from"./site-0qcp10b6.js";import{F}from"./site-k39ttcq6.js";import{o}from"./site-wb5mhmd7.js";class Xg extends Ye{constructor(t){super(t);this.count=this.registerDataOutput("count",F),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function $g(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",Xg)}
export{Xg,$g};

//# debugId=831EBA72C2C94DC264756E2164756E21
//# sourceMappingURL=site-kb33tn0w.js.map
