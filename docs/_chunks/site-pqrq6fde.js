import{Zt}from"./site-2c72r6tm.js";import{o}from"./site-hckmh010.js";class wg extends Zt{constructor(e){super(e);this.config=e,this.executionSignals=[],this.setNumberOfOutputSignals(this.config.outputSignalCount)}_execute(e){for(let t=0;t<this.executionSignals.length;t++)this.executionSignals[t]._activateSignal(e)}setNumberOfOutputSignals(e=1){while(this.executionSignals.length>e){let t=this.executionSignals.pop();if(t)t.disconnectFromAll(),this._unregisterSignalOutput(t.name)}while(this.executionSignals.length<e)this.executionSignals.push(this._registerSignalOutput(`out_${this.executionSignals.length}`))}getClassName(){return"FlowGraphSequenceBlock"}}var i=!1;function Pg(){if(i)return;i=!0,o("FlowGraphSequenceBlock",wg)}
export{wg,Pg};

//# debugId=9C5BA5EA3DACA5D264756E2164756E21
//# sourceMappingURL=site-pqrq6fde.js.map
