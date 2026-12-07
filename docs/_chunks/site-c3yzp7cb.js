import{je}from"./site-p8p1gzf6.js";import{A}from"./site-gaychhwy.js";import{hs}from"./site-924nc1fb.js";import{o}from"./site-g0ddn2sr.js";class tg extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",A)}_execute(t,i){let r=hs(t,this.sound.getValue(t));if(!r){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}r.stop(),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopSoundBlock"}}var e=!1;function ig(){if(e)return;e=!0,o("FlowGraphStopSoundBlock",tg)}
export{tg,ig};

//# debugId=FA21D533BE9B975B64756E2164756E21
//# sourceMappingURL=site-c3yzp7cb.js.map
