import{R,F}from"./site-s4cb0bgv.js";import{fs}from"./site-p1s7pryv.js";import{Wi}from"./site-e3r919wt.js";import{o}from"./site-8c7vjb6c.js";class Mm extends Wi{constructor(e){super(F,e);this.sound=this.registerDataInput("sound",R)}_doOperation(e){let r=fs(e,this.sound.getValue(e));if(!r)return;return r.volume}getClassName(){return"FlowGraphGetSoundVolumeBlock"}}var t=!1;function Pm(){if(t)return;t=!0,o("FlowGraphGetSoundVolumeBlock",Mm)}
export{Mm,Pm};

//# debugId=6685B1A06CE9823564756E2164756E21
//# sourceMappingURL=site-abm0ndyz.js.map
