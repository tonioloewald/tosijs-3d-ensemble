import{si}from"./site-fxscyhfm.js";import{o}from"./site-73szdbrm.js";class Ux extends si{constructor(e){super(e);this.config=e,this.executionSignals=[],this.setNumberOfOutputSignals(this.config.outputSignalCount)}_execute(e){for(let t=0;t<this.executionSignals.length;t++)this.executionSignals[t]._activateSignal(e)}setNumberOfOutputSignals(e=1){while(this.executionSignals.length>e){let t=this.executionSignals.pop();if(t)t.disconnectFromAll(),this._unregisterSignalOutput(t.name)}while(this.executionSignals.length<e)this.executionSignals.push(this._registerSignalOutput(`out_${this.executionSignals.length}`))}getClassName(){return"FlowGraphSequenceBlock"}}var i=!1;function Wx(){if(i)return;i=!0,o("FlowGraphSequenceBlock",Ux)}
export{Ux,Wx};

//# debugId=7412341D945E7F0664756E2164756E21
//# sourceMappingURL=site-nxkd6vyv.js.map
