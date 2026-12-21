import{je}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{fs}from"./site-fcgx9fav.js";import{o}from"./site-hckmh010.js";class r_ extends je{constructor(e){super(e);this.sound=this.registerDataInput("sound",R)}_execute(e,s){let t=fs(e,this.sound.getValue(e));if(!t){this._reportError(e,"No sound provided"),this.out._activateSignal(e);return}if(t.state===5)t.resume();else if(t.state===2||t.state===3)t.pause();this.out._activateSignal(e)}getClassName(){return"FlowGraphPauseSoundBlock"}}var r=!1;function s_(){if(r)return;r=!0,o("FlowGraphPauseSoundBlock",r_)}
export{r_,s_};

//# debugId=6EBCFCEFAC3C7A9C64756E2164756E21
//# sourceMappingURL=site-mdm8gejx.js.map
