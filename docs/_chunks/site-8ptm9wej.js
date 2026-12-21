import{je}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{fs}from"./site-p1s7pryv.js";import{o}from"./site-8c7vjb6c.js";class rg extends je{constructor(e){super(e);this.sound=this.registerDataInput("sound",R)}_execute(e,s){let t=fs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}if(t.state===5)t.resume();else if(t.state===2||t.state===3)t.pause();this.out._activateSignal(e)}getClassName(){return"FlowGraphPauseSoundBlock"}}var r=!1;function sg(){if(r)return;r=!0,o("FlowGraphPauseSoundBlock",rg)}
export{rg,sg};

//# debugId=B8AFFA349F4C074564756E2164756E21
//# sourceMappingURL=site-8ptm9wej.js.map
