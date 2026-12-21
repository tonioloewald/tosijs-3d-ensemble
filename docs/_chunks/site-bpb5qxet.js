import{ss,ci}from"./site-6a2b5k0m.js";import{R,F}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class o_ extends ci{constructor(e){super(e);this.type="PointerOut",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshOutOfPointer=this.registerDataOutput("meshOutOfPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);if(this.meshOutOfPointer.setValue(t.mesh,e),this.pointerId.setValue(t.pointerId,e),!(t.over&&(t.over===r||ss(t.over,r)))&&(t.mesh===r||ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOutEventBlock"}}var s=!1;function a_(){if(s)return;s=!0,o("FlowGraphPointerOutEventBlock",o_)}
export{o_,a_};

//# debugId=EA6EB1A7416B5E8864756E2164756E21
//# sourceMappingURL=site-bpb5qxet.js.map
