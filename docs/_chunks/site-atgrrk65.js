import{je}from"./site-p8p1gzf6.js";import{A,Qe}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class Wm extends je{constructor(t){super(t);this.body=this.registerDataInput("body",A),this.velocity=this.registerDataInput("velocity",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setAngularVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetAngularVelocityBlock"}}var i=!1;function Hm(){if(i)return;i=!0,o("FlowGraphSetAngularVelocityBlock",Wm)}
export{Wm,Hm};

//# debugId=93456484F764052964756E2164756E21
//# sourceMappingURL=site-atgrrk65.js.map
