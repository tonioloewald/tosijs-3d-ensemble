import{je}from"./site-2c72r6tm.js";import{R,F,He}from"./site-xchmwwe1.js";import{fs}from"./site-fcgx9fav.js";import{o}from"./site-hckmh010.js";class Jm extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",R),this.volume=this.registerDataInput("volume",F,1),this.startOffset=this.registerDataInput("startOffset",F,0),this.loop=this.registerDataInput("loop",He,!1)}_execute(t,i){let e=fs(t,this.sound.getValue(t));if(!e){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}let r=this.volume.getValue(t),a=this.startOffset.getValue(t),l=this.loop.getValue(t);e.play({volume:r,startOffset:a,loop:l}),this.out._activateSignal(t)}getClassName(){return"FlowGraphPlaySoundBlock"}}var s=!1;function e_(){if(s)return;s=!0,o("FlowGraphPlaySoundBlock",Jm)}
export{Jm,e_};

//# debugId=70028D4912C0018864756E2164756E21
//# sourceMappingURL=site-gqz6xzy6.js.map
