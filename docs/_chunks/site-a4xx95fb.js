import{ss,ci}from"./site-2c72r6tm.js";import{R,F}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class og extends ci{constructor(e){super(e);this.type="PointerOut",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshOutOfPointer=this.registerDataOutput("meshOutOfPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);if(this.meshOutOfPointer.setValue(t.mesh,e),this.pointerId.setValue(t.pointerId,e),!(t.over&&(t.over===r||ss(t.over,r)))&&(t.mesh===r||ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOutEventBlock"}}var s=!1;function ag(){if(s)return;s=!0,o("FlowGraphPointerOutEventBlock",og)}
export{og,ag};

//# debugId=9A07ECFBAEA8266A64756E2164756E21
//# sourceMappingURL=site-a4xx95fb.js.map
