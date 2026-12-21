import{je}from"./site-6a2b5k0m.js";import{R,F,He}from"./site-s4cb0bgv.js";import{fs}from"./site-p1s7pryv.js";import{o}from"./site-8c7vjb6c.js";class Jm extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1),this.startOffset=this.registerDataInput("startOffset",F,0),this.loop=this.registerDataInput("loop",He,!1)}_execute(t,i){let e=fs(t,this.sound.getValue(t));if(!e){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}let r=this.volume.getValue(t),a=this.startOffset.getValue(t),l=this.loop.getValue(t);e.play({volume:r,startOffset:a,loop:l}),this.out._activateSignal(t)}getClassName(){return"FlowGraphPlaySoundBlock"}}var s=!1;function eg(){if(s)return;s=!0,o("FlowGraphPlaySoundBlock",Jm)}
export{Jm,eg};

//# debugId=062CAC32E9ABCC9B64756E2164756E21
//# sourceMappingURL=site-p1bmq1xz.js.map
