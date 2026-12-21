import{ss,ci}from"./site-2c72r6tm.js";import{R,F}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class sg extends ci{constructor(e){super(e);this.type="PointerOver",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",R,e?.targetMesh),this.meshUnderPointer=this.registerDataOutput("meshUnderPointer",R)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);this.meshUnderPointer.setValue(t.mesh,e);let i=t.out&&(t.out===r||ss(t.out,r));if(this.pointerId.setValue(t.pointerId,e),!i&&(t.mesh===r||ss(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOverEventBlock"}}var s=!1;function ng(){if(s)return;s=!0,o("FlowGraphPointerOverEventBlock",sg)}
export{sg,ng};

//# debugId=DEADA98ADDA32CC064756E2164756E21
//# sourceMappingURL=site-cm338s5m.js.map
