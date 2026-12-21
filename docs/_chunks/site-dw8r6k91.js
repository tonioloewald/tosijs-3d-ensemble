import{be,no,li}from"./site-6a2b5k0m.js";import{R}from"./site-s4cb0bgv.js";import{o}from"./site-8c7vjb6c.js";class cg extends be{constructor(e){super(e);this.config=e,this._inputCases=new Map,this.case=this.registerDataInput("case",R,NaN),this.default=this.registerDataInput("default",R),this.value=this.registerDataOutput("value",R);let s=this.config.cases||[];for(let t of s){if(t=li(t),this.config.treatCasesAsIntegers){if(t=t|0,this._inputCases.has(t))return}this._inputCases.set(t,this.registerDataInput(`in_${t}`,R))}}_updateOutputs(e){let s=this.case.getValue(e),t;if(no(s))t=this._getOutputValueForCase(li(s),e);if(!t)t=this.default.getValue(e);this.value.setValue(t,e)}_getOutputValueForCase(e,s){return this._inputCases.get(e)?.getValue(s)}getClassName(){return"FlowGraphDataSwitchBlock"}}var a=!1;function ug(){if(a)return;a=!0,o("FlowGraphDataSwitchBlock",cg)}
export{cg,ug};

//# debugId=7223757FFF242E3864756E2164756E21
//# sourceMappingURL=site-dw8r6k91.js.map
