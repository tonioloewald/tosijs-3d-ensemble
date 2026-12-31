import{Ss,gi}from"./site-fxscyhfm.js";import{R,k}from"./site-2ej4p9gq.js";import{o}from"./site-73szdbrm.js";class gx extends gi{constructor(e){super(e);this.type="PointerOut",this.pointerId=this.registerDataOutput("pointerId",k),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshOutOfPointer=this.registerDataOutput("meshOutOfPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);if(this.meshOutOfPointer.setValue(t.mesh,e),this.pointerId.setValue(t.pointerId,e),!(t.over&&(t.over===r||Ss(t.over,r)))&&(t.mesh===r||Ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOutEventBlock"}}var s=!1;function xx(){if(s)return;s=!0,o("FlowGraphPointerOutEventBlock",gx)}
export{gx,xx};

//# debugId=695B45FC26298CCE64756E2164756E21
//# sourceMappingURL=site-e5t4n8c4.js.map
