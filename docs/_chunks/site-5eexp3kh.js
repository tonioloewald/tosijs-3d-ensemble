import{je}from"./site-p8p1gzf6.js";import{A,Qe}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class _g extends je{constructor(t){super(t);this.body=this.registerDataInput("body",A),this.velocity=this.registerDataInput("velocity",Qe)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setLinearVelocity(this.velocity.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetLinearVelocityBlock"}}var i=!1;function xg(){if(i)return;i=!0,o("FlowGraphSetLinearVelocityBlock",_g)}
export{_g,xg};

//# debugId=0595F6EEC0C5E58164756E2164756E21
//# sourceMappingURL=site-5eexp3kh.js.map
