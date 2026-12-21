import{ss,ci}from"./site-6a2b5k0m.js";import{R,F}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class s_ extends ci{constructor(e){super(e);this.type="PointerOver",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshUnderPointer=this.registerDataOutput("meshUnderPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);this.meshUnderPointer.setValue(t.mesh,e);let i=t.out&&(t.out===r||ss(t.out,r));if(this.pointerId.setValue(t.pointerId,e),!i&&(t.mesh===r||ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOverEventBlock"}}var s=!1;function n_(){if(s)return;s=!0,o("FlowGraphPointerOverEventBlock",s_)}
export{s_,n_};

//# debugId=AC406ABC2FF4136064756E2164756E21
//# sourceMappingURL=site-062mqjmf.js.map
