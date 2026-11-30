import{He}from"./site-k39ttcq6.js";import{ql}from"./site-v925hejr.js";import{o}from"./site-wb5mhmd7.js";class d_ extends ql{constructor(e){super(e);this.type="KeyDown",this.isRepeat=this.registerDataOutput("isRepeat",He)}_executeEvent(e,t){let r=t.event.repeat??!1;if(r&&this.config?.ignoreRepeat)return!0;return this.isRepeat.setValue(r,e),super._executeEvent(e,t)}getClassName(){return"FlowGraphKeyDownEventBlock"}}var s=!1;function p_(){if(s)return;s=!0,o("FlowGraphKeyDownEventBlock",d_)}
export{d_,p_};

//# debugId=A8AA799845DA478C64756E2164756E21
//# sourceMappingURL=site-aq46k3re.js.map
