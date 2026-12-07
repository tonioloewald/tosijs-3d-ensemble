import{je}from"./site-p8p1gzf6.js";import{A,F}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class $m extends je{constructor(t){super(t);this.body=this.registerDataInput("body",A),this.motionType=this.registerDataInput("motionType",F,2)}_execute(t,r){let e=this.body.getValue(t);if(!e){this._reportError(t,"No physics body provided"),this.out._activateSignal(t);return}e.setMotionType(this.motionType.getValue(t)),this.out._activateSignal(t)}getClassName(){return"FlowGraphSetPhysicsMotionTypeBlock"}}var i=!1;function Xm(){if(i)return;i=!0,o("FlowGraphSetPhysicsMotionTypeBlock",$m)}
export{$m,Xm};

//# debugId=1BCC8115EB96B13264756E2164756E21
//# sourceMappingURL=site-5ma6cw9z.js.map
