import{Ac}from"./site-3ggx23fr.js";import{Hh}from"./site-kqqgc8vj.js";class zv extends Ac{constructor(e,t){super(e,t)}}class up extends zv{constructor(e,t){super(e,t);this._subGraph=new up._SubGraph(this)}async _initAsync(e){if(await this._subGraph.initAsync(e),this.engine.mainOut){if(!this._connect(this.engine.mainOut))throw Error("Connect failed")}this.engine._addMainBus(this)}dispose(){super.dispose(),this.engine._removeMainBus(this)}get _inNode(){return this._subGraph._inNode}get _outNode(){return this._subGraph._outNode}_connect(e){if(!super._connect(e))return!1;if(e._inNode)this._outNode?.connect(e._inNode);return!0}_disconnect(e){if(!super._disconnect(e))return!1;if(e._inNode)this._outNode?.disconnect(e._inNode);return!0}getClassName(){return"_WebAudioMainBus"}}up._SubGraph=class extends Hh{get _downstreamNodes(){return this._owner._downstreamNodes??null}};
export{zv,up};

//# debugId=5C101C4D882FFBBB64756E2164756E21
//# sourceMappingURL=site-f7s9af4x.js.map
