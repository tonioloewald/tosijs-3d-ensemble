import{Yt}from"./site-0qcp10b6.js";import{o}from"./site-wb5mhmd7.js";class Tg extends Yt{constructor(e){super(e);this.config=e,this.executionSignals=[],this.setNumberOfOutputSignals(this.config.outputSignalCount)}_execute(e){for(let t=0;t<this.executionSignals.length;t++)this.executionSignals[t]._activateSignal(e)}setNumberOfOutputSignals(e=1){while(this.executionSignals.length>e){let t=this.executionSignals.pop();if(t)t.disconnectFromAll(),this._unregisterSignalOutput(t.name)}while(this.executionSignals.length<e)this.executionSignals.push(this._registerSignalOutput(`out_${this.executionSignals.length}`))}getClassName(){return"FlowGraphSequenceBlock"}}var i=!1;function Cg(){if(i)return;i=!0,o("FlowGraphSequenceBlock",Tg)}
export{Tg,Cg};

//# debugId=DF128F7E4BC3563864756E2164756E21
//# sourceMappingURL=site-b24y876c.js.map
