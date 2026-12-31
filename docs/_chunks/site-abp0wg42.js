import{Ke}from"./site-fxscyhfm.js";import{R,k,je}from"./site-2ej4p9gq.js";import{Ps}from"./site-aw3hvqfv.js";import{o}from"./site-73szdbrm.js";class fg extends Ke{constructor(t){super(t);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",k,1),this.startOffset=this.registerDataInput("startOffset",k,0),this.loop=this.registerDataInput("loop",je,!1)}_execute(t,i){let e=Ps(t,this.sound.getValue(t));if(!e){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}let r=this.volume.getValue(t),a=this.startOffset.getValue(t),l=this.loop.getValue(t);e.play({volume:r,startOffset:a,loop:l}),this.out._activateSignal(t)}getClassName(){return"FlowGraphPlaySoundBlock"}}var s=!1;function dg(){if(s)return;s=!0,o("FlowGraphPlaySoundBlock",fg)}
export{fg,dg};

//# debugId=9404A792F84E2B3764756E2164756E21
//# sourceMappingURL=site-abp0wg42.js.map
