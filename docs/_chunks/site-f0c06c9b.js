import{je}from"./site-2c72r6tm.js";import{R,F}from"./site-xchmwwe1.js";import{fs}from"./site-fcgx9fav.js";import{o}from"./site-hckmh010.js";class Rm extends je{constructor(e){super(e);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1)}_execute(e,i){let t=fs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}let u=this.volume.getValue(e);t.volume=u,this.out._activateSignal(e)}getClassName(){return"FlowGraphSetSoundVolumeBlock"}}var r=!1;function Am(){if(r)return;r=!0,o("FlowGraphSetSoundVolumeBlock",Rm)}
export{Rm,Am};

//# debugId=B676065C3F20C45564756E2164756E21
//# sourceMappingURL=site-f0c06c9b.js.map
