'use strict';
function renderSPTJM(e){let a=data.students||[],label=s=>s.sptjm?.status||'Belum terbit',states=['Terverifikasi','Menunggu berkas fisik','Menunggu verifikasi','Belum diunggah','Ditolak','Belum terbit'];e.innerHTML=heading('SPTJM Orang Tua/Wali','Dokumen bermeterai • '+(years.find(y=>y.id===year)?.label||''),(role==='super'?btn('Pengaturan SPTJM','sptjmSettings','', ''):'')+btn('Excel rekap','sptjmExcel30')+btn('Berita acara PDF','berita30')+btn('Unduh ZIP dokumen','sptjmZip30'))+'<div class="metrics metrics37 sptjmMetrics37">'+states.map((z,i)=>metricCard37(z,a.filter(x=>label(x)===z).length,'',['green','amber','blue','orange','rose','slate'][i])).join('')+'</div><div class="card stack"><label>Cari siswa<input id="spSearch30" placeholder="Nama, NISN atau nomor SPTJM"></label><div class="tablewrap"><table><thead><tr><th>Nama / NISN</th><th>Kelas</th><th>Status</th><th>Tindakan</th></tr></thead><tbody id="spRows30"></tbody></table></div></div>';let draw=()=>{$('#spRows30').innerHTML=a.filter(s=>(s.nama+' '+s.nisn+' '+(s.sptjm?.version||'')).toLowerCase().includes($('#spSearch30').value.toLowerCase())).map(s=>'<tr><td>'+esc(s.nama)+'<br><small>'+esc(s.nisn)+'</small></td><td>'+esc(s.kelas)+'</td><td>'+badge(label(s))+(s.sptjm?.version?'<br><small>'+esc(s.sptjm.version)+'</small>':'')+'</td><td><div class="row">'+(s.sptjm?.hasFile?btn('Unduh','sptjmAdminFile30',s.id):'')+((s.sptjm?.status==='Menunggu verifikasi'||s.sptjm?.method==='fisik'&&['Menunggu berkas fisik','Ditolak'].includes(s.sptjm.status))?btn('Periksa','sptjmReview30',s.id,''):'')+'</div></td></tr>').join('')};$('#spSearch30').addEventListener('input',draw);draw()}
const KOP_KEYS33=['kop_gambar','kop_kiri','kop_kanan'];
async function kopFile33(f,header){if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>15*1024*1024)throw Error('Gunakan gambar maksimal 15 MB.');let url=URL.createObjectURL(f);try{let im=new Image();im.src=url;await im.decode();let c=document.createElement('canvas'),scale=Math.min(1,(header?1900:600)/Math.max(im.width,im.height));c.width=Math.max(1,Math.round(im.width*scale));c.height=Math.max(1,Math.round(im.height*scale));let x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);let line=false;if(header){let d=x.getImageData(0,0,c.width,c.height).data;for(let y=Math.floor(c.height*.73);y<c.height;y++){let n=0;for(let a=0;a<c.width;a++){let i=(y*c.width+a)*4;if(d[i]<100&&d[i+1]<100&&d[i+2]<100)n++;}if(n/c.width>.70){line=true;break}}}let q=.92,out=c.toDataURL('image/jpeg',q);while(out.length>600000&&q>.3)out=c.toDataURL('image/jpeg',q-=.1);if(out.length>600000)throw Error('Gambar terlalu besar setelah kompresi.');return {url:out,line};}finally{URL.revokeObjectURL(url)}}
function pdf33(r){
 if(!window.jspdf?.jsPDF)throw Error('Library PDF belum termuat.');let d=new jspdf.jsPDF('p','mm','a4'),sc=JSON.parse(r.school),o=JSON.parse(r.snapshot),assets=r.kopAssets||{},y=13,L=19,R=191,W=172;
 const font=(size,bold=false)=>{d.setFont('times',bold?'bold':'normal');d.setFontSize(size)};
 const reserve=h=>{if(y+h>278){d.addPage();y=19}};
 const para=(t,size=11,bold=false,center=false,width=W)=>{font(size,bold);let lines=d.splitTextToSize(String(t||''),width);for(let l of lines){reserve(5);d.text(l,center?105:L,y,{align:center?'center':'left'});y+=size*.38+1.2}};
 const image=(src,x,top,w,h)=>{if(!src)return 0;try{let prop=d.getImageProperties(src),ratio=Math.min(w/prop.width,h/prop.height),iw=prop.width*ratio,ih=prop.height*ratio;d.addImage(src,prop.fileType,x+(w-iw)/2,top,iw,ih);return ih}catch(e){return 0}};
 let imH=sc.kop_mode==='gambar'?image(assets.kop_gambar,L,y,W,44):0;if(imH)y+=imH+2;else{let top=y;let logoL=assets.kop_kiri,logoR=assets.kop_kanan;image(logoL,L,top,23,26);image(logoR,R-23,top,23,26);y+=4;let w=124;[sc.kop_baris1,sc.kop_baris2].filter(Boolean).forEach(t=>para(t,12,false,true,w));para(sc.kop_baris3||sc.nama||'Sekolah',15,true,true,w);para(sc.kop_alamat||[sc.alamat,sc.rt||sc.rw?'RT '+(sc.rt||'-')+'/RW '+(sc.rw||'-'):'',sc.desa,sc.kecamatan,sc.kabupaten,sc.provinsi,sc.kode_pos].filter(Boolean).join(', '),9,false,true,w);para(sc.kop_kontak||[sc.npsn?'NPSN: '+sc.npsn:'',sc.telepon_sekolah?'Telp. '+sc.telepon_sekolah:'',sc.email,sc.website].filter(Boolean).join('  |  '),9,false,true,w);if(logoL||logoR)y=Math.max(y,top+28);}
 if(!imH||(sc.kop_garis==='auto'?sc.kop_detected:sc.kop_garis)!=='ada'){d.setDrawColor(0);d.setLineWidth(.8);d.line(L,y,R,y);d.setLineWidth(.25);d.line(L,y+1.4,R,y+1.4);}y+=7;
 para('SURAT PERNYATAAN TANGGUNG JAWAB MUTLAK',13,true,true);para('KEBENARAN DATA IDENTITAS PESERTA DIDIK',11,true,true);para('Nomor: '+r.version,10,false,true);y+=2;
 para('Yang bertanda tangan di bawah ini:',11);let pairs=[['Nama orang tua/wali',r.guardian],['Hubungan dengan siswa',r.relation],['Nama peserta didik',o.nama],['NISN / NIS', [o.nisn,o.nis].filter(Boolean).join(' / ')],['Tempat, tanggal lahir',[o.tempat,birthDisplay(o.lahir)].filter(Boolean).join(', ')],['Jenis kelamin',genderCode(o.gender)==='L'?'Laki-laki':genderCode(o.gender)==='P'?'Perempuan':o.gender],['Kelas / Rombel',o.kelas],['Tahun ajaran',r.label],['Tahun terbit ijazah',r.ijazah||String(r.label).split('/')[1]],...Object.entries({program:'Program pendidikan',konsentrasi:'Konsentrasi keahlian',peminatan:'Peminatan',nomor_peserta:'Nomor peserta'}).filter(([k])=>o[k]).map(([k,l])=>[l,o[k]])];for(let [k,v] of pairs){font(10.5);let lines=d.splitTextToSize(String(v||'—'),109);reserve(lines.length*4.25);d.text(k,L+3,y);d.text(':',L+57,y);d.text(lines,L+61,y);y+=lines.length*4.25;}y+=2;para('Dengan ini menyatakan bahwa:',11,true);
 String(r.text||'').split(/\n+/).filter(t=>t.trim()).forEach((t,i)=>{
  font(10.5);let width=W-8,lines=d.splitTextToSize(t.trim().replace(/\s+/g,' '),width);
  // Hanging indent, justified non-final lines; final line stays left aligned.
  lines.forEach((line,j)=>{reserve(4.2);if(j===0)d.text((i+1)+'.',L,y);
   let words=line.trim().split(/\s+/),x=L+8;
   if(j<lines.length-1&&words.length>1){let widths=words.map(w=>d.getTextWidth(w)),gap=(width-widths.reduce((a,b)=>a+b,0))/(words.length-1);
    if(gap>0){words.forEach((w,k)=>{d.text(w,x,y);x+=widths[k]+gap;});}else d.text(line,x,y);
   }else d.text(line,x,y);y+=4.15;
  });y+=.8;
 });
 font(11,true);let names=d.splitTextToSize(r.guardian||'—',88);
 // Keep all signature elements together; typical SPTJM fits one A4.
 reserve(49+names.length*4.5);y+=3;font(11);let date=new Date(r.time).toLocaleDateString('id-ID',{timeZone:'Asia/Jakarta',day:'numeric',month:'long',year:'numeric'});
 d.text((sc.kabupaten?sc.kabupaten+', ':'')+date,144,y,{align:'center'});y+=5;d.text('Orang tua/wali peserta didik',144,y,{align:'center'});y+=3;
 let top=y;d.setDrawColor(140);d.setLineWidth(.2);d.rect(108,top+4,24,12);font(7);d.text('Meterai Rp10.000',120,top+11,{align:'center'});
 if(r.signature&&r.method!=='fisik')image(r.signature,134,top+1,48,25);
 // 34 mm clear vertical space for meterai + handwritten signature, separated from name.
 y=top+34;font(11,true);d.text(names,144,y,{align:'center'});return d;
}
function sptjmClick34(a,id){if(a==='sptjmSettings'){openSptjmSettings34();return true}if(a==='sptjmPreview'){previewKop33();return true}if(!['sptjmReview30','sptjmAdminFile30','sptjmExcel30','berita30','sptjmZip30'].includes(a))return false;sptjmAdminAction34(a,id);return true}
function sptjmAdminAction34(a,id){let s=data.students.find(x=>x.id===id);if(a==='sptjmReview30'){modal('Verifikasi SPTJM',form('sptjmReviewForm30','<input type="hidden" name="id" value="'+esc(id)+'"><p>'+esc(s.nama)+' · '+esc(s.sptjm.version)+'</p>'+(s.sptjm.method==='fisik'?'<div class="notice">Periksa berkas fisik yang telah diserahkan orang tua; tidak perlu upload.</div>':btn('Unduh dokumen untuk diperiksa','sptjmAdminFile30',id))+sel('decision','Hasil pemeriksaan',['Terverifikasi','Ditolak'],'Terverifikasi')+'<label class="row"><input type="checkbox" name="checked"> Saya telah memeriksa isi, tanda tangan, meterai, dan identitas.</label><label>Catatan<textarea name="note" required></textarea></label>'));return}task(async()=>{if(a==='sptjmAdminFile30')downloadDoc30(await rpc('sptjmAdminDownload',{year,id}));else if(a==='sptjmExcel30')await excel(data.students);else if(a==='berita30'){if(!window.jspdf?.jsPDF)throw Error('Library PDF belum termuat.');let d=new jspdf.jsPDF(),a=data.students;d.setFontSize(15);d.text('BERITA ACARA PEMERIKSAAN DATA',15,20);d.setFontSize(11);d.text((config.nama_sekolah||'Sekolah')+' | '+(years.find(y=>y.id===year)?.label||''),15,30);d.text('Rekap per '+new Date().toLocaleDateString('id-ID'),15,38);d.autoTable({startY:45,head:[['Indikator','Jumlah']],body:[['Total siswa',a.length],['Konfirmasi sesuai',a.filter(s=>s.status==='Sesuai').length],['SPTJM terverifikasi',a.filter(s=>s.sptjm?.status==='Terverifikasi').length],['Final admin',a.filter(s=>s.final).length],['Portal berhasil',a.filter(s=>s.portal?.startsWith('Berhasil')).length]]});let y=d.lastAutoTable.finalY+20;d.text('Operator Sekolah',15,y);d.text('Kepala Sekolah',125,y);d.text(config.operator||'________________',15,y+25);d.text(config.nama_kepsek||'________________',125,y+25);d.save(fileName('Berita Acara','pdf'))}else if(a==='sptjmZip30'){if(!window.JSZip)throw Error('Library ZIP belum termuat.');if(!await decide('Unduh berkas SPTJM privat untuk tahun ini?'))return;let zip=new JSZip(),errors=[];for(let s of data.students.filter(x=>x.sptjm?.hasFile)){try{let r=await rpc('sptjmAdminDownload',{year,id:s.id});zip.file(s.nisn+'-'+sptjmFileName36(s.sptjm.version)+'.'+({'application/pdf':'pdf','image/jpeg':'jpg','image/png':'png','image/webp':'webp'})[r.mime],r.base64,{base64:true})}catch(e){errors.push(s.nisn+': '+e.message)}}if(errors.length)zip.file('Kesalahan.txt',errors.join('\n'));download(await zip.generateAsync({type:'blob'}),'SPTJM-PRIVAT.zip')}})}
async function sptjmSubmit34(formId,f,p){switch(formId){case 'sptjmSettingsForm':await saveSptjmSettings34(f);return;case 'sptjmReviewForm30':await rpc('sptjmReview',{year,id:p.id,decision:p.decision,note:p.note,checked:!!p.checked});close();await refresh();toast('Pemeriksaan SPTJM tersimpan.');return;}}
// Dedicated SPTJM settings: only the active mode contributes changes.
const SPTJM_FIELDS34=['sptjm_method','kop_mode','sptjm_text','sptjm_kode'];
function sptjmFileName36(v){return String(v||'SPTJM').replace(/[\\/:*?"<>|]+/g,'-');}
function schoolCodeUI36(v){let code=String(v||'').trim().toUpperCase();if(code&&!/^[A-Z0-9][A-Z0-9-]{0,24}$/.test(code))throw Error('Kode surat maksimal 25 karakter: huruf, angka dan tanda hubung (-).');return code;}
function exampleNumber36(code){let d=new Date(Date.now()+7*3600000),roman=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];return 'SPTJM-6D86/001/'+roman[d.getUTCMonth()]+'/'+(schoolCodeUI36(code)||(/^\d{8}$/.test(config.npsn||'')?config.npsn:'SEKOLAH'))+'/'+d.getUTCFullYear();}
const MANUAL_FIELDS34=['kop_baris1','kop_baris2','kop_baris3','kop_alamat','kop_kontak'];
function kopAssetUI34(k,label,c){
 return '<div class="card stack"><strong>'+esc(label)+'</strong>'+(c[k]?'<img alt="Gambar tersimpan" style="object-fit:contain;max-width:100%;max-height:150px;align-self:center;background:white" src="'+esc(c[k])+'">':'')+'<input aria-label="'+esc(label)+'" type="file" data-kop-file="'+k+'" accept="image/png,image/jpeg,image/webp"><label class="row"><input type="checkbox" data-kop-clear="'+k+'"> Hapus gambar tersimpan</label></div>';
}
function settingsKop33(){
 let c=config,mode=c.kop_mode==='gambar'?'gambar':'manual';
 return '<div class="stack sptjm-settings34">'+choice33('sptjm_method','Metode penyerahan SPTJM',[['unggah','Tanda tangan / unggah dokumen'],['fisik','Unduh, cetak, tanda tangan manual dan serahkan fisik']],c.sptjm_method||'unggah')+'<p class="muted">Berlaku untuk surat baru. Surat yang telah terbit tetap menggunakan versi semula.</p><h2>Kop surat</h2>'+choice33('kop_mode','Jenis kop',[['manual','Susun manual (teks dan dua logo)'],['gambar','Unggah gambar kop lengkap']],mode)+
 '<section id="kopManual34" class="kop-panel34" '+(mode==='manual'?'':'hidden')+'><h3>Susun kop manual</h3><div class="formgrid">'+field('kop_baris1','Baris 1 — pemerintah/yayasan',c.kop_baris1||'')+field('kop_baris2','Baris 2 — dinas pendidikan',c.kop_baris2||'')+field('kop_baris3','Baris 3 — nama sekolah (kosong = profil sekolah)',c.kop_baris3||'')+field('kop_alamat','Alamat kop (kosong = profil)',c.kop_alamat||'')+field('kop_kontak','Kontak kop (kosong = profil)',c.kop_kontak||'')+'</div><div class="formgrid">'+kopAssetUI34('kop_kiri','Logo kiri (opsional)',c)+kopAssetUI34('kop_kanan','Logo kanan (opsional)',c)+'</div><p class="muted">Teks diratakan ke tengah. Logo dan garis bawah disusun otomatis.</p></section>'+
 '<section id="kopGambar34" class="kop-panel34" '+(mode==='gambar'?'':'hidden')+'><h3>Gambar kop lengkap</h3>'+kopAssetUI34('kop_gambar','Unggah gambar kop (JPG/PNG/WebP)',c)+choice33('kop_garis','Garis bawah gambar kop',[['auto','Deteksi otomatis saat unggah'],['ada','Sudah ada garis'],['tambah','Tambahkan garis']],c.kop_garis||'auto')+'<p class="muted">Proporsi gambar dipertahankan. Hasil deteksi garis dapat dikoreksi manual.</p></section>'+
 '<h2>Nomor SPTJM</h2><label>Kode surat sekolah<input name="sptjm_kode" maxlength="25" placeholder="SDN-PLS3" value="'+esc(c.sptjm_kode||'')+'"></label><div class="notice"><small>Contoh format</small><br><strong id="sptjmNumberExample36">'+esc(exampleNumber36(c.sptjm_kode))+'</strong><p class="muted">Kode acak, urutan konfirmasi sesuai per tahun ajaran, bulan Romawi, kode sekolah, dan tahun kalender (WIB). Kode kosong menggunakan NPSN atau SEKOLAH. Nomor tercatat tidak berubah ketika kode diganti.</p></div><h2>Template SPTJM</h2><label>Isi pernyataan<textarea name="sptjm_text" rows="7" maxlength="7000">'+esc(c.sptjm_text||DEFAULT_SPTJM30)+'</textarea></label><p class="muted">Gunakan {tahun_ijazah} untuk menyisipkan tahun terbit. Pernyataan tanggung jawab tambahan akan ditambahkan otomatis.</p><div class="sptjm-actions34">'+btn('Pratinjau SPTJM PDF (data contoh)','sptjmPreview')+'</div></div>';
}
function syncKopMode34(f){
 const mode=f.querySelector('[name=kop_mode]').value==='gambar'?'gambar':'manual';
 for(const [selector,active] of [['#kopManual34',mode==='manual'],['#kopGambar34',mode==='gambar']]){
  const panel=f.querySelector(selector);panel.hidden=!active;
  for(const el of panel.querySelectorAll('input,select,textarea,button'))el.disabled=!active;
 }
}
function openSptjmSettings34(){
 if(role!=='super'){toast('Hanya super admin yang dapat mengubah pengaturan SPTJM.');return}
 modal('Pengaturan SPTJM',form('sptjmSettingsForm',settingsKop33(),'Simpan pengaturan SPTJM'),true);
 syncKopMode34($('#sptjmSettingsForm'));
 let f=$('#sptjmSettingsForm');f.querySelector('[name=sptjm_kode]')?.addEventListener?.('input',e=>{let out=$('#sptjmNumberExample36');if(!out)return;try{out.textContent=exampleNumber36(e.target.value)}catch(err){out.textContent='Kode surat belum valid';}});
}
async function collectSptjm34(f){
 const raw=formData(f),mode=raw.kop_mode;
 if(!['manual','gambar'].includes(mode))throw Error('Pilih jenis kop surat.');
 let p={};
 for(const k of [...SPTJM_FIELDS34,...(mode==='manual'?MANUAL_FIELDS34:['kop_garis'])])if(k in raw)p[k]=raw[k];
 if('sptjm_kode'in p)p.sptjm_kode=schoolCodeUI36(p.sptjm_kode);
 let assets=Object.fromEntries(KOP_KEYS33.map(k=>[k,config[k]||'']));
 for(const k of mode==='manual'?['kop_kiri','kop_kanan']:['kop_gambar']){
  const file=f.querySelector('[data-kop-file='+k+']')?.files?.[0],clear=f.querySelector('[data-kop-clear='+k+']')?.checked;
  if(file){let img=await kopFile33(file,k==='kop_gambar');p[k]=assets[k]=img.url;if(k==='kop_gambar')p.kop_detected=img.line?'ada':'tambah';}
  else if(clear)p[k]=assets[k]='';
 }
 if(mode==='gambar'&&!assets.kop_gambar)throw Error('Unggah gambar kop terlebih dahulu.');
 return {patch:p,assets};
}
async function saveSptjmSettings34(f){
 if(role!=='super')throw Error('Hanya super admin yang dapat mengubah pengaturan SPTJM.');
 let {patch}=await collectSptjm34(f);
 await rpc('config',patch);pub=await rpc('public');
 // Update local config from server, retaining immutable surat versions.
 close();await refresh();toast('Pengaturan SPTJM berhasil disimpan.');
}
function previewKop33(){task(async()=>{
 if(role!=='super')throw Error('Akses ditolak.');
 let f=$('#sptjmSettingsForm');if(!f)throw Error('Buka pengaturan SPTJM terlebih dahulu.');
 let {patch:p,assets}=await collectSptjm34(f);
 let y=years.find(x=>x.id===year)||pub.year,issue=y?.ijazah||String(y?.label||'').split('/')[1]||'2027',label=y?.label||'2026/2027';
 let text=buildSptjmText34(p.sptjm_text||DEFAULT_SPTJM30,issue);
 let r={version:exampleNumber36(p.sptjm_kode??config.sptjm_kode),label,ijazah:issue,guardian:'Nama Orang Tua Contoh',relation:'Ibu',time:new Date().toISOString(),text,method:p.sptjm_method,school:JSON.stringify({...config,...p,nama:config.nama_sekolah}),snapshot:JSON.stringify({nama:'Siswa Contoh',nisn:'0000000001',nis:'001',tempat:'Tangerang',lahir:'2015-01-12',gender:'P',kelas:'Kelas 6-A'}),kopAssets:assets};
 pdf33(r).save('SPTJM-CONTOH.pdf');
})}
