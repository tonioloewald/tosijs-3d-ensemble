import{Ye}from"./site-ywfdzccj.js";import{F}from"./site-7bnyqvg8.js";import{o}from"./site-e03bk40a.js";class $g extends Ye{constructor(t){super(t);this.count=this.registerDataOutput("count",F),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function Xg(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",$g)}
export{$g,Xg};

//# debugId=B2E6E461D1B825F964756E2164756E21
//# sourceMappingURL=site-6y3mf6ea.js.map
