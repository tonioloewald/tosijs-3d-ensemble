import{Ye}from"./site-y2pdn8y9.js";import{R,F,He}from"./site-qj82jh99.js";import{hs}from"./site-ya7ra56h.js";import{o}from"./site-gpsp10qn.js";class Ym extends Ye{constructor(t){super(t);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1),this.startOffset=this.registerDataInput("startOffset",F,0),this.loop=this.registerDataInput("loop",He,!1)}_execute(t,i){let e=hs(t,this.sound.getValue(t));if(!e){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}let r=this.volume.getValue(t),a=this.startOffset.getValue(t),l=this.loop.getValue(t);e.play({volume:r,startOffset:a,loop:l}),this.out._activateSignal(t)}getClassName(){return"FlowGraphPlaySoundBlock"}}var s=!1;function jm(){if(s)return;s=!0,o("FlowGraphPlaySoundBlock",Ym)}
export{Ym,jm};

//# debugId=68EE6BD6932BB84064756E2164756E21
//# sourceMappingURL=site-mnhjy3nx.js.map
