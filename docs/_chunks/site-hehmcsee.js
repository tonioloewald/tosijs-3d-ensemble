import{Ye}from"./site-y2pdn8y9.js";import{R,F}from"./site-qj82jh99.js";import{hs}from"./site-ya7ra56h.js";import{o}from"./site-gpsp10qn.js";class Sm extends Ye{constructor(e){super(e);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1)}_execute(e,i){let t=hs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}let u=this.volume.getValue(e);t.volume=u,this.out._activateSignal(e)}getClassName(){return"FlowGraphSetSoundVolumeBlock"}}var r=!1;function ym(){if(r)return;r=!0,o("FlowGraphSetSoundVolumeBlock",Sm)}
export{Sm,ym};

//# debugId=612688C79B3D125C64756E2164756E21
//# sourceMappingURL=site-hehmcsee.js.map
