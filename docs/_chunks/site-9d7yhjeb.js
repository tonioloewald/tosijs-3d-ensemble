import{U}from"./site-5cjyr235.js";import{q,Y}from"./site-p0ad4mhz.js";var t="KHR_materials_ior";class Km{constructor(e){this.name=t,this.order=180,this._loader=e,this.enabled=this._loader.isExtensionUsed(t)}dispose(){this._loader=null}loadMaterialPropertiesAsync(e,r,s){return U.LoadExtensionAsync(e,r,this.name,async(o,i)=>{let n=[];return n.push(this._loader.loadMaterialPropertiesAsync(e,r,s)),n.push(this._loadIorPropertiesAsync(o,i,s)),await Promise.all(n).then(()=>{})})}_loadIorPropertiesAsync(e,r,s){let o=this._loader._getOrCreateMaterialAdapter(s),i=r.ior!==void 0?r.ior:Km._DEFAULT_IOR;return o.specularIor=i,Promise.resolve()}}Km._DEFAULT_IOR=1.5;var a=!1;function xy(){if(a)return;a=!0,Y(t),q(t,!0,(e)=>new Km(e))}
export{Km,xy};

//# debugId=B38031C838E8EF4064756E2164756E21
//# sourceMappingURL=site-9d7yhjeb.js.map
