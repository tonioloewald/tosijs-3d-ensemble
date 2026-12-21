import{R,He}from"./site-s4cb0bgv.js";import{fs}from"./site-p1s7pryv.js";import{Wi}from"./site-e3r919wt.js";import{o}from"./site-8c7vjb6c.js";class Om extends Wi{constructor(e){super(He,e);this.sound=this.registerDataInput("sound",R)}_doOperation(e){let r=fs(e,this.sound.getValue(e));if(!r)return;return r.state===3||r.state===2}getClassName(){return"FlowGraphIsSoundPlayingBlock"}}var t=!1;function Dm(){if(t)return;t=!0,o("FlowGraphIsSoundPlayingBlock",Om)}
export{Om,Dm};

//# debugId=22692B3A5403E92264756E2164756E21
//# sourceMappingURL=site-r1rtwxhw.js.map
