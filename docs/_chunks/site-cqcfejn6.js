import{be,no,li}from"./site-2c72r6tm.js";import{R}from"./site-xchmwwe1.js";import{o}from"./site-hckmh010.js";class c_ extends be{constructor(e){super(e);this.config=e,this._inputCases=new Map,this.case=this.registerDataInput("case",R,NaN),this.default=this.registerDataInput("default",R),this.value=this.registerDataOutput("value",R);let s=this.config.cases||[];for(let t of s){if(t=li(t),this.config.treatCasesAsIntegers){if(t=t|0,this._inputCases.has(t))return}this._inputCases.set(t,this.registerDataInput(`in_${t}`,R))}}_updateOutputs(e){let s=this.case.getValue(e),t;if(no(s))t=this._getOutputValueForCase(li(s),e);if(!t)t=this.default.getValue(e);this.value.setValue(t,e)}_getOutputValueForCase(e,s){return this._inputCases.get(e)?.getValue(s)}getClassName(){return"FlowGraphDataSwitchBlock"}}var a=!1;function u_(){if(a)return;a=!0,o("FlowGraphDataSwitchBlock",c_)}
export{c_,u_};

//# debugId=FE402E1CB54CFFFE64756E2164756E21
//# sourceMappingURL=site-cqcfejn6.js.map
