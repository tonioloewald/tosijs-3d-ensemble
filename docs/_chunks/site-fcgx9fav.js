function Pd(t){if(!t)return null;if(typeof t==="string")return t;if(typeof t.play==="function")return null;let n=t.name;return typeof n==="string"?n:null}function fs(t,n){if(n&&typeof n.play==="function")return n;let o=Pd(n);return o!==null?t.configuration.coordinator.getSoundAsset(o):null}
export{Pd,fs};

//# debugId=C0353A12704A38EF64756E2164756E21
//# sourceMappingURL=site-fcgx9fav.js.map
