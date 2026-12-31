import{je}from"./site-2ej4p9gq.js";import{kc}from"./site-tw4q83a4.js";import{o}from"./site-73szdbrm.js";class wg extends kc{constructor(e){super(e);this.type="KeyDown",this.isRepeat=this.registerDataOutput("isRepeat",je)}_executeEvent(e,t){let r=t.event.repeat??!1;if(r&&this.config?.ignoreRepeat)return!0;return this.isRepeat.setValue(r,e),super._executeEvent(e,t)}getClassName(){return"FlowGraphKeyDownEventBlock"}}var s=!1;function Ig(){if(s)return;s=!0,o("FlowGraphKeyDownEventBlock",wg)}
export{wg,Ig};

//# debugId=B485F08743A0301964756E2164756E21
//# sourceMappingURL=site-c52qxezw.js.map
