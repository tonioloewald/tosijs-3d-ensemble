import{Ye}from"./site-y2pdn8y9.js";import{R}from"./site-qj82jh99.js";import{hs}from"./site-ya7ra56h.js";import{o}from"./site-gpsp10qn.js";class Qm extends Ye{constructor(t){super(t);this.sound=this.registerDataInput("sound",R)}_execute(t,i){let r=hs(t,this.sound.getValue(t));if(!r){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}r.stop(),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopSoundBlock"}}var e=!1;function qm(){if(e)return;e=!0,o("FlowGraphStopSoundBlock",Qm)}
export{Qm,qm};

//# debugId=AA9DA07B9E09243464756E2164756E21
//# sourceMappingURL=site-ag1sdj0f.js.map
