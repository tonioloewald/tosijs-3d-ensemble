import{Zt}from"./site-6a2b5k0m.js";import{o}from"./site-8c7vjb6c.js";class I_ extends Zt{constructor(e){super(e);this.config=e,this.executionSignals=[],this.setNumberOfOutputSignals(this.config.outputSignalCount)}_execute(e){for(let t=0;t<this.executionSignals.length;t++)this.executionSignals[t]._activateSignal(e)}setNumberOfOutputSignals(e=1){while(this.executionSignals.length>e){let t=this.executionSignals.pop();if(t)t.disconnectFromAll(),this._unregisterSignalOutput(t.name)}while(this.executionSignals.length<e)this.executionSignals.push(this._registerSignalOutput(`out_${this.executionSignals.length}`))}getClassName(){return"FlowGraphSequenceBlock"}}var i=!1;function M_(){if(i)return;i=!0,o("FlowGraphSequenceBlock",I_)}
export{I_,M_};

//# debugId=EBFDA9385C84FC5164756E2164756E21
//# sourceMappingURL=site-nn9hrg79.js.map
