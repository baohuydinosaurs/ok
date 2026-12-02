export const profiles={
 LIGHT:{dpr:1,particles:55,exposure:1.02,textureTile:128},
 MEDIUM:{dpr:1.2,particles:110,exposure:1.06,textureTile:256},
 STRONG:{dpr:1.5,particles:190,exposure:1.1,textureTile:384},
 ULTRA:{dpr:1.8,particles:320,exposure:1.14,textureTile:768},
 'SUPER ULTRA':{dpr:2.2,particles:520,exposure:1.18,textureTile:1024}
};
const KEY='neon-triner-quality-v2';
export function getProfileName(){try{const n=localStorage.getItem(KEY);return profiles[n]?n:'MEDIUM';}catch{return 'MEDIUM';}}
export function getProfile(){return profiles[getProfileName()];}
export function chooseProfile(n){if(profiles[n]&&n!==getProfileName()){try{localStorage.setItem(KEY,n);location.reload();}catch{console.warn('Performance profile cannot be saved in this browser context.');}}}
export function getRenderBudget(p){const mobile=matchMedia('(pointer:coarse)').matches||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);return{mobile,dpr:Math.min(devicePixelRatio||1,p.dpr,mobile?1.35:2.2),textureTile:mobile?Math.min(p.textureTile,512):p.textureTile};}
