import{Ye}from"./site-ywfdzccj.js";import{R,F}from"./site-7bnyqvg8.js";import{hs}from"./site-ya7ra56h.js";import{o}from"./site-e03bk40a.js";class Sm extends Ye{constructor(e){super(e);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1)}_execute(e,i){let t=hs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}let u=this.volume.getValue(e);t.volume=u,this.out._activateSignal(e)}getClassName(){return"FlowGraphSetSoundVolumeBlock"}}var r=!1;function ym(){if(r)return;r=!0,o("FlowGraphSetSoundVolumeBlock",Sm)}
export{Sm,ym};

//# debugId=612688C79B3D125C64756E2164756E21
//# sourceMappingURL=site-1jh8jqch.js.map
