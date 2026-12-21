import{He}from"./site-s4cb0bgv.js";import{ql}from"./site-1phsmrxr.js";import{o}from"./site-8c7vjb6c.js";class vg extends ql{constructor(e){super(e);this.type="KeyDown",this.isRepeat=this.registerDataOutput("isRepeat",He)}_executeEvent(e,t){let r=t.event.repeat??!1;if(r&&this.config?.ignoreRepeat)return!0;return this.isRepeat.setValue(r,e),super._executeEvent(e,t)}getClassName(){return"FlowGraphKeyDownEventBlock"}}var s=!1;function bg(){if(s)return;s=!0,o("FlowGraphKeyDownEventBlock",vg)}
export{vg,bg};

//# debugId=A2D07C9CDA9CBA1A64756E2164756E21
//# sourceMappingURL=site-51ntsayx.js.map
