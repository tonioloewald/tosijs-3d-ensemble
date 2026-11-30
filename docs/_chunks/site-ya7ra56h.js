function Cd(t){if(!t)return null;if(typeof t==="string")return t;if(typeof t.play==="function")return null;let n=t.name;return typeof n==="string"?n:null}function hs(t,n){if(n&&typeof n.play==="function")return n;let o=Cd(n);return o!==null?t.configuration.coordinator.getSoundAsset(o):null}
export{Cd,hs};

//# debugId=8A5C3D88A2E5393A64756E2164756E21
//# sourceMappingURL=site-ya7ra56h.js.map
