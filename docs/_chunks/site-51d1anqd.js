import{Rc}from"./site-yjp9t00x.js";import{Wh}from"./site-ehcv3war.js";class Hv extends Rc{constructor(e,t){super(e,t)}}class up extends Hv{constructor(e,t){super(e,t);this._subGraph=new up._SubGraph(this)}async _initAsync(e){if(await this._subGraph.initAsync(e),this.engine.mainOut){if(!this._connect(this.engine.mainOut))throw Error("Connect failed")}this.engine._addMainBus(this)}dispose(){super.dispose(),this.engine._removeMainBus(this)}get _inNode(){return this._subGraph._inNode}get _outNode(){return this._subGraph._outNode}_connect(e){if(!super._connect(e))return!1;if(e._inNode)this._outNode?.connect(e._inNode);return!0}_disconnect(e){if(!super._disconnect(e))return!1;if(e._inNode)this._outNode?.disconnect(e._inNode);return!0}getClassName(){return"_WebAudioMainBus"}}up._SubGraph=class extends Wh{get _downstreamNodes(){return this._owner._downstreamNodes??null}};
export{Hv,up};

//# debugId=B65005E584BF8C7264756E2164756E21
//# sourceMappingURL=site-51d1anqd.js.map
