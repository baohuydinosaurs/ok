const KEY="niar-web-save-v1";
export class LocalSaveStore {
  save(payload){try{localStorage.setItem(KEY,JSON.stringify({schema:1,savedAt:new Date().toISOString(),payload}));return true}catch(error){console.warn("Save failed",error);return false}}
  load(){try{const data=JSON.parse(localStorage.getItem(KEY)||"null");return data?.schema===1&&data.payload&&typeof data.payload==="object"?data.payload:null}catch(error){console.warn("Invalid save",error);return null}}
  clear(){try{localStorage.removeItem(KEY);return true}catch{return false}}
}