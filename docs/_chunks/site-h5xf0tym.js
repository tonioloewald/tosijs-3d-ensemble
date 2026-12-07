import{rs,ai}from"./site-p8p1gzf6.js";import{A,F}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class o_ extends ai{constructor(e){super(e);this.type="PointerOut",this.pointerId=this.registerDataOutput("pointerId",F),this.targetMesh=this.registerDataInput("targetMesh",A,e?.targetMesh),this.meshOutOfPointer=this.registerDataOutput("meshOutOfPointer",A)}_executeEvent(e,t){let r=this.targetMesh.getValue(e);if(this.meshOutOfPointer.setValue(t.mesh,e),this.pointerId.setValue(t.pointerId,e),!(t.over&&(t.over===r||rs(t.over,r)))&&(t.mesh===r||rs(t.mesh,r)))return this._execute(e),!this.config?.stopPropagation;return!0}_getReferencedMesh(e){return this.targetMesh.getValue(e)}_preparePendingTasks(e){}_cancelPendingTasks(e){}getClassName(){return"FlowGraphPointerOutEventBlock"}}var s=!1;function a_(){if(s)return;s=!0,o("FlowGraphPointerOutEventBlock",o_)}
export{o_,a_};

//# debugId=68B81B6C140C64B164756E2164756E21
//# sourceMappingURL=site-h5xf0tym.js.map
