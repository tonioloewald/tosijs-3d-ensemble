import{je}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{fs}from"./site-fcgx9fav.js";import{o}from"./site-hckmh010.js";class t_ extends je{constructor(t){super(t);this.sound=this.registerDataInput("sound",R)}_execute(t,i){let r=fs(t,this.sound.getValue(t));if(!r){this._reportError(t,"No sound provided"),this.out._activateSignal(t);return}r.stop(),this.out._activateSignal(t)}getClassName(){return"FlowGraphStopSoundBlock"}}var e=!1;function i_(){if(e)return;e=!0,o("FlowGraphStopSoundBlock",t_)}
export{t_,i_};

//# debugId=CFC6E34BFC0F27DE64756E2164756E21
//# sourceMappingURL=site-tkfjfrpn.js.map
