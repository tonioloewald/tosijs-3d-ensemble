import{je}from"./site-p8p1gzf6.js";import{A,F,He}from"./site-gaychhwy.js";import{hs}from"./site-924nc1fb.js";import{o}from"./site-g0ddn2sr.js";class Jm extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",A),this.volume=this.registerDataInput("volume",F,1),this.startOffset=this.registerDataInput("startOffset",F,0),this.loop=this.registerDataInput("loop",He,!1)}_execute(t,i){let e=hs(t,this.sound.getValue(t));if(!e){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}let r=this.volume.getValue(t),a=this.startOffset.getValue(t),l=this.loop.getValue(t);e.play({volume:r,startOffset:a,loop:l}),this.out._activateSignal(t)}getClassName(){return"FlowGraphPlaySoundBlock"}}var s=!1;function eg(){if(s)return;s=!0,o("FlowGraphPlaySoundBlock",Jm)}
export{Jm,eg};

//# debugId=F59163BD1DDB857B64756E2164756E21
//# sourceMappingURL=site-chzy807w.js.map
