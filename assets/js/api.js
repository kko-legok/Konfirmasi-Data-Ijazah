'use strict';
// Transport GitHub -> iframe GAS -> google.script.run -> rpc.
// No cross-origin fetch, JSONP, localStorage, or secrets in query strings.
const githubRpc = (() => {
 const protocol='ops-ijazah-gh-1';
 const randomId=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
 const googleOrigin=origin=>/^https:\/\/(?:script\.google\.com|script\.googleusercontent\.com|[a-z0-9-]+-script\.googleusercontent\.com)$/.test(origin);
 function descendant(source,root){
  try{let w=source;for(let i=0;w&&i<10;i++){if(w===root)return true;let p=w.parent;if(!p||p===w)return false;w=p;}}catch{}
  return false;
 }
 let frame=null,peer=null,peerOrigin='',channel='',connection=null,connected=false,readyTimer;
 const pending=new Map();
 function endpoint(){
  if(location.protocol!=='https:')throw Error('Buka alamat GitHub Pages HTTPS, bukan file lokal.');
  let raw=GITHUB_CONFIG.apiUrl.trim();
  if(raw.includes('GANTI_DENGAN'))throw Error('URL backend belum diisi di assets/js/config.js.');
  let u;
  try{u=new URL(raw);}catch{throw Error('URL backend tidak valid.');}
  if(u.origin!=='https://script.google.com'||!/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(u.pathname)||u.search||u.hash)throw Error('Gunakan URL Web App GAS HTTPS resmi yang berakhir /exec, tanpa parameter.');
  return u;
 }
 function connect(){
  if(connection)return connection;
  connection=new Promise((resolve,reject)=>{
   let url;try{url=endpoint();channel=randomId();}catch(e){reject(e);return;}
   url.searchParams.set('view','github');url.searchParams.set('channel',channel);
   frame=document.createElement('iframe');
   frame.title='Koneksi Google Apps Script';
   frame.hidden=true;frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;
   frame.src=url.href;
   function receive(e){
    const m=e.data;
    if(!m||m.protocol!==protocol||m.channel!==channel||!googleOrigin(e.origin)||!descendant(e.source,frame?.contentWindow))return;
    if(m.kind==='ready'){
     if(connected&&(e.source!==peer||e.origin!==peerOrigin))return;
     peer=e.source;peerOrigin=e.origin;
     peer.postMessage({protocol,channel,kind:'ack'},peerOrigin);
     if(!connected){connected=true;clearTimeout(readyTimer);resolve();}
     return;
    }
    if(!connected||e.source!==peer||e.origin!==peerOrigin||m.kind!=='result')return;
    let req=pending.get(m.id);if(!req)return;
    pending.delete(m.id);clearTimeout(req.timer);
    if(m.error)req.reject(Error(String(m.error)));else req.resolve(m.response);
   }
   window.addEventListener('message',receive);
   readyTimer=setTimeout(()=>{
    window.removeEventListener('message',receive);frame.remove();frame=null;
    reject(Error('Backend tidak merespons. Periksa GITHUB_ORIGIN, URL /exec, izin akses deployment, atau pemblokiran iframe/cookie oleh browser.'));
   },25000);
   document.body.append(frame);
  });
  return connection;
 }
 return async(action,payload,token)=>{
  await connect();
  return new Promise((resolve,reject)=>{
   const id=randomId(),timer=setTimeout(()=>{pending.delete(id);reject(Error('Waktu tunggu server habis. Muat ulang dan periksa status data sebelum mengulang perubahan.'));},120000);
   pending.set(id,{resolve,reject,timer});
   try{peer.postMessage({protocol,channel,kind:'request',id,action,payload,token},peerOrigin);}
   catch(e){clearTimeout(timer);pending.delete(id);reject(Error('Koneksi backend terputus. Muat ulang halaman.'));}
  });
 };
})();
