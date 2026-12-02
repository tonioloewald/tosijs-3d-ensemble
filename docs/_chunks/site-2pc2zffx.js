import{rs,oi}from"./site-y2pdn8y9.js";import{R,F}from"./site-qj82jh99.js";import{o}from"./site-gpsp10qn.js";class eg extends oi{constructor(e){super(e);this.type="PointerOut",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshOutOfPointer=this.registerDataOutput("meshOutOfPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);if(this.meshOutOfPointer.setValue(t.mesh,e),this.pointerId.setValue(t.pointerId,e),!(t.over&&(t.over===r||rs(t.over,r)))&&(t.mesh===r||rs(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOutEventBlock"}}var s=!1;function tg(){if(s)return;s=!0,o("FlowGraphPointerOutEventBlock",eg)}
export{eg,tg};

//# debugId=71333E777B7F0F8864756E2164756E21
//# sourceMappingURL=site-2pc2zffx.js.map
