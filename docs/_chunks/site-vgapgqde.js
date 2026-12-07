import{je}from"./site-p8p1gzf6.js";import{A,F}from"./site-gaychhwy.js";import{hs}from"./site-924nc1fb.js";import{o}from"./site-g0ddn2sr.js";class Rm extends je{constructor(e){super(e);this.sound=this.registerDataInput("sound",A),this.volume=this.registerDataInput("volume",F,1)}_execute(e,i){let t=hs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}let u=this.volume.getValue(e);t.volume=u,this.out._activateSignal(e)}getClassName(){return"FlowGraphSetSoundVolumeBlock"}}var r=!1;function wm(){if(r)return;r=!0,o("FlowGraphSetSoundVolumeBlock",Rm)}
export{Rm,wm};

//# debugId=102E5E46E7A7057E64756E2164756E21
//# sourceMappingURL=site-vgapgqde.js.map
