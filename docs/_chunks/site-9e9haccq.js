import{Ke}from"./site-fxscyhfm.js";import{R}from"./site-2ej4p9gq.js";import{Ps}from"./site-aw3hvqfv.js";import{o}from"./site-73szdbrm.js";class pg extends Ke{constructor(t){super(t);this.sound=this.registerDataInput("sound",R)}_execute(t,i){let r=Ps(t,this.sound.getValue(t));if(!r){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}r.stop(),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopSoundBlock"}}var e=!1;function mg(){if(e)return;e=!0,o("FlowGraphStopSoundBlock",pg)}
export{pg,mg};

//# debugId=68E0F9A8D8CDFC5B64756E2164756E21
//# sourceMappingURL=site-9e9haccq.js.map
