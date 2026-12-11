import{je}from"./site-m9r7enxn.js";import{A}from"./site-gaychhwy.js";import{hs}from"./site-924nc1fb.js";import{o}from"./site-g0ddn2sr.js";class rg extends je{constructor(e){super(e);this.sound=this.registerDataInput("sound",A)}_execute(e,s){let t=hs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}if(t.state===5)t.resume();else if(t.state===2||t.state===3)t.pause();this.out._activateSignal(e)}getClassName(){return"FlowGraphPauseSoundBlock"}}var r=!1;function sg(){if(r)return;r=!0,o("FlowGraphPauseSoundBlock",rg)}
export{rg,sg};

//# debugId=5C161811239F557164756E2164756E21
//# sourceMappingURL=site-839yat7d.js.map
