import{z}from"./site-n0j4emvf.js";import{j,H}from"./site-kb5h0md1.js";var t="KHR_materials_ior";class Wp{constructor(e){this.name=t,this.order=180,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,s){return z.LoadExtensionAsync(e,r,this.name,async(o,i)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,s)),n.push(this._loadIorPropertiesAsync(o,i,s)),await Promise.all(n).then(()=>{})})}_loadIorPropertiesAsync(e,r,s){let o=this._loader._getOrCreateMaterialAdapter(s),i=r.ior!==void 0?r.ior:Wp._DEFAULT_IOR;return o.specularIor=i,Promise.resolve()}}Wp._DEFAULT_IOR=1.5;var a=!1;function tS(){if(a)return;a=!0,H(t),j(t,!0,(e)=>new Wp(e))}
export{Wp,tS};

//# debugId=63B61957E95D720364756E2164756E21
//# sourceMappingURL=site-39zptzer.js.map
