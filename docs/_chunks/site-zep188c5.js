import{Ac}from"./site-jggga8hv.js";import{Hh}from"./site-yekpffz1.js";class z0 extends Ac{constructor(e,t){super(e,t)}}class up extends z0{constructor(e,t){super(e,t);this._subGraph=new up._SubGraph(this)}async _initAsync(e){if(await this._subGraph.initAsync(e),this.engine.mainOut){if(!this._connect(this.engine.mainOut))throw Error("Connect failed")}this.engine._addMainBus(this)}dispose(){super.dispose(),this.engine._removeMainBus(this)}get _inNode(){return this._subGraph._inNode}get _outNode(){return this._subGraph._outNode}_connect(e){if(!super._connect(e))return!1;if(e._inNode)this._outNode?.connect(e._inNode);return!0}_disconnect(e){if(!super._disconnect(e))return!1;if(e._inNode)this._outNode?.disconnect(e._inNode);return!0}getClassName(){return"_WebAudioMainBus"}}up._SubGraph=class extends Hh{get _downstreamNodes(){return this._owner._downstreamNodes??null}};
export{z0,up};

//# debugId=7B85496457CA3AD664756E2164756E21
//# sourceMappingURL=site-zep188c5.js.map
