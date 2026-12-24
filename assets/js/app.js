'use strict';
document.addEventListener('click',e=>{
 let b=e.target.closest('button[data-act]');if(!b)return;e.preventDefault();let a=b.dataset.act,id=b.dataset.id;
 if(a==='evidenceClose35'){closeEvidence35();return}
 if(a==='evidenceSave35'){savePreview35();return}
 if(a==='evidencePage35'){let v=evidenceView35;if(v)task(async()=>renderEvidencePage35(v,v.page+Number(id)));return}
 if(a==='close'){if(bootstrapLogin){task(async()=>{try{await rpc('logout')}finally{await localLogout()}})}else close();return}
 if(a==='logout'){task(async()=>{try{await rpc('logout')}finally{await localLogout()}});return}
 if(a==='theme'){document.body.classList.toggle('dark');return}
 if(loginClick34(a)||studentClick34(a,id)||sptjmClick34(a,id)||dwsClick34(a,id))return;
 adminClick34(a,id);
});
document.addEventListener('change',e=>{let t=e.target;if(studentChange35(t)||loginChange34(t))return;if(t.name==='kop_mode'&&t.closest('#sptjmSettingsForm')){syncKopMode34(t.closest('form'));return}adminChange34(t)});
document.addEventListener('input',e=>studentInput35(e.target));
document.addEventListener('submit',e=>{e.preventDefault();let f=e.target,formId=f.getAttribute('id');task(async()=>{
 let p=formData(f);
 if(['loginForm','adminLoginForm'].includes(formId))return loginSubmit34(formId,p);
 if(['studentConfirmForm','sptjmCreateForm30','sptjmUploadForm30'].includes(formId))return studentSubmit34(formId,f,p);
 if(['sptjmSettingsForm','sptjmReviewForm30'].includes(formId))return sptjmSubmit34(formId,f,p);
 if(formId==='dwsForm30')return dwsSubmit34(formId,p);
 return adminSubmit34(formId,f,p);
})});
async function startGithub(){
 if(working)return;
 working=true;$('#busy').classList.remove('hidden');
 try{pub=await rpc('public');loginUI();}
 catch(e){
  $('#root').innerHTML='<section class="card stack" style="max-width:680px;margin:32px auto"><h1>Konfirmasi Data Ijazah</h1><p class="muted">Koneksi backend belum berhasil.</p><p class="formError" role="alert">'+esc(e.message||String(e))+'</p><p>Operator: periksa URL /exec di assets/js/config.js, GITHUB_ORIGIN di Code.gs, deployment, dan setup database. Gunakan HTTPS dan muat ulang setelah perbaikan.</p><button type="button" id="retryGithub">Coba lagi</button></section>';
  $('#retryGithub').onclick=()=>location.reload();
 }finally{working=false;$('#busy').classList.add('hidden');}
}
startGithub();
