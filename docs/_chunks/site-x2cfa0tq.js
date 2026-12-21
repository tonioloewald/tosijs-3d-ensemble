import{je}from"./site-2c72r6tm.js";import{F}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class Zg extends je{constructor(t){super(t);this.count=this.registerDataOutput("count",F),this.reset=this._registerSignalInput("reset")}_execute(t,i){if(i===this.reset){t._setExecutionVariable(this,"count",0),this.count.setValue(0,t);return}let e=t._getExecutionVariable(this,"count",0)+1;t._setExecutionVariable(this,"count",e),this.count.setValue(e,t),this.out._activateSignal(t)}getClassName(){return"FlowGraphCallCounterBlock"}}var r=!1;function Kg(){if(r)return;r=!0,o("FlowGraphCallCounterBlock",Zg)}
export{Zg,Kg};

//# debugId=A4EF5EAD342DB2F764756E2164756E21
//# sourceMappingURL=site-x2cfa0tq.js.map
