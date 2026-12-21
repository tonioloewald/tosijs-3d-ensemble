import{je}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{fs}from"./site-p1s7pryv.js";import{o}from"./site-8c7vjb6c.js";class tg extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",R)}_execute(t,i){let r=fs(t,this.sound.getValue(t));if(!r){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}r.stop(),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopSoundBlock"}}var e=!1;function ig(){if(e)return;e=!0,o("FlowGraphStopSoundBlock",tg)}
export{tg,ig};

//# debugId=0A08B768D422F24E64756E2164756E21
//# sourceMappingURL=site-p56wmh2p.js.map
