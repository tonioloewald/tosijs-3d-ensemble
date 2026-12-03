import{Rc}from"./site-hwb7fex5.js";import{kh}from"./site-6h7m9w60.js";class k0 extends Rc{constructor(e,t){super(e,t)}}class np extends k0{constructor(e,t){super(e,t);this._subGraph=new np._SubGraph(this)}async _initAsync(e){if(await this._subGraph.initAsync(e),this.engine.mainOut){if(!this._connect(this.engine.mainOut))throw Error("Connect failed")}this.engine._addMainBus(this)}dispose(){super.dispose(),this.engine._removeMainBus(this)}get _inNode(){return this._subGraph._inNode}get _outNode(){return this._subGraph._outNode}_connect(e){if(!super._connect(e))return!1;if(e._inNode)this._outNode?.connect(e._inNode);return!0}_disconnect(e){if(!super._disconnect(e))return!1;if(e._inNode)this._outNode?.disconnect(e._inNode);return!0}getClassName(){return"_WebAudioMainBus"}}np._SubGraph=class extends kh{get _downstreamNodes(){return this._owner._downstreamNodes??null}};
export{k0,np};

//# debugId=9BF8EF810FC96B6364756E2164756E21
//# sourceMappingURL=site-s4fhaqsy.js.map
