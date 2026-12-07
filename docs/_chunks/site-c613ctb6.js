import{be,ro,oi}from"./site-p8p1gzf6.js";import{A}from"./site-gaychhwy.js";import{o}from"./site-g0ddn2sr.js";class cg extends be{constructor(e){super(e);this.config=e,this._inputCases=new Map,this.case=this.registerDataInput("case",A,NaN),this.default=this.registerDataInput("default",A),this.value=this.registerDataOutput("value",A);let s=this.config.cases||[];for(let t of s){if(t=oi(t),this.config.treatCasesAsIntegers){if(t=t|0,this._inputCases.has(t))return}this._inputCases.set(t,this.registerDataInput(`in_${t}`,A))}}_updateOutputs(e){let s=this.case.getValue(e),t;if(ro(s))t=this._getOutputValueForCase(oi(s),e);if(!t)t=this.default.getValue(e);this.value.setValue(t,e)}_getOutputValueForCase(e,s){return this._inputCases.get(e)?.getValue(s)}getClassName(){return"FlowGraphDataSwitchBlock"}}var a=!1;function ug(){if(a)return;a=!0,o("FlowGraphDataSwitchBlock",cg)}
export{cg,ug};

//# debugId=999BF83F4565E8D764756E2164756E21
//# sourceMappingURL=site-c613ctb6.js.map
