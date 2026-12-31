import{mu}from"./site-4k9xqvr7.js";import{Uf}from"./site-af11v4wc.js";class Qb extends mu{constructor(e,t){super(e,t)}}class fm extends Qb{constructor(e,t){super(e,t);this._subGraph=new fm._SubGraph(this)}async _initAsync(e){if(await this._subGraph.initAsync(e),this.engine.mainOut){if(!this._connect(this.engine.mainOut))throw Error("Connect failed")}this.engine._addMainBus(this)}dispose(){super.dispose(),this.engine._removeMainBus(this)}get _inNode(){return this._subGraph._inNode}get _outNode(){return this._subGraph._outNode}_connect(e){if(!super._connect(e))return!1;if(e._inNode)this._outNode?.connect(e._inNode);return!0}_disconnect(e){if(!super._disconnect(e))return!1;if(e._inNode)this._outNode?.disconnect(e._inNode);return!0}getClassName(){return"_WebAudioMainBus"}}fm._SubGraph=class extends Uf{get _downstreamNodes(){return this._owner._downstreamNodes??null}};
export{Qb,fm};

//# debugId=B939C742C10229EF64756E2164756E21
//# sourceMappingURL=site-xa9av26v.js.map
