import{He}from"./site-xchmwwe1.js";import{ql}from"./site-b7t5av5h.js";import{o}from"./site-hckmh010.js";class v_ extends ql{constructor(e){super(e);this.type="KeyDown",this.isRepeat=this.registerDataOutput("isRepeat",He)}_executeEvent(e,t){let r=t.event.repeat??!1;if(r&&this.config?.ignoreRepeat)return!0;return this.isRepeat.setValue(r,e),super._executeEvent(e,t)}getClassName(){return"FlowGraphKeyDownEventBlock"}}var s=!1;function b_(){if(s)return;s=!0,o("FlowGraphKeyDownEventBlock",v_)}
export{v_,b_};

//# debugId=909F0368ED894F3864756E2164756E21
//# sourceMappingURL=site-w0kc9hbm.js.map
