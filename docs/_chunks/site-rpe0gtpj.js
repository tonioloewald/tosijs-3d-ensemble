import{Ke}from"./site-fxscyhfm.js";import{R,k}from"./site-2ej4p9gq.js";import{Ps}from"./site-aw3hvqfv.js";import{o}from"./site-73szdbrm.js";class F_ extends Ke{constructor(e){super(e);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",k,1)}_execute(e,i){let t=Ps(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}let u=this.volume.getValue(e);t.volume=u,this.out._activateSignal(e)}getClassName(){return"FlowGraphSetSoundVolumeBlock"}}var r=!1;function k_(){if(r)return;r=!0,o("FlowGraphSetSoundVolumeBlock",F_)}
export{F_,k_};

//# debugId=A86308792745B4D164756E2164756E21
//# sourceMappingURL=site-rpe0gtpj.js.map
