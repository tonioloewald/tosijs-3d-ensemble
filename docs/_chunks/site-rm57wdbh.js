import{z}from"./site-gk5p2d0f.js";import{Y,W}from"./site-8p5wa24k.js";var t="KHR_materials_ior";class Hp{constructor(e){this.name=t,this.order=180,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,s){return z.LoadExtensionAsync(e,r,this.name,async(o,i)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,s)),n.push(this._loadIorPropertiesAsync(o,i,s)),await Promise.all(n).then(()=>{})})}_loadIorPropertiesAsync(e,r,s){let o=this._loader._getOrCreateMaterialAdapter(s),i=r.ior!==void 0?r.ior:Hp._DEFAULT_IOR;return o.specularIor=i,Promise.resolve()}}Hp._DEFAULT_IOR=1.5;var a=!1;function sS(){if(a)return;a=!0,W(t),Y(t,!0,(e)=>new Hp(e))}
export{Hp,sS};

//# debugId=1433C5C9E54CB72764756E2164756E21
//# sourceMappingURL=site-rm57wdbh.js.map
