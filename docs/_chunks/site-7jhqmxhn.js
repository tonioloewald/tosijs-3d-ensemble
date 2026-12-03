import{Ye}from"./site-ywfdzccj.js";import{R}from"./site-7bnyqvg8.js";import{hs}from"./site-ya7ra56h.js";import{o}from"./site-e03bk40a.js";class Zm extends Ye{constructor(e){super(e);this.sound=this.registerDataInput("sound",R)}_execute(e,s){let t=hs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}if(t.state===5)t.resume();else if(t.state===2||t.state===3)t.pause();this.out._activateSignal(e)}getClassName(){return"FlowGraphPauseSoundBlock"}}var r=!1;function Km(){if(r)return;r=!0,o("FlowGraphPauseSoundBlock",Zm)}
export{Zm,Km};

//# debugId=7F0B77C158101D5E64756E2164756E21
//# sourceMappingURL=site-7jhqmxhn.js.map
