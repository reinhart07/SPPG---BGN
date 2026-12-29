/* tambahan.js — pasang sebelum </body>: <script src="tambahan.js"></script> */
(()=>{
const P={"Nusa Tenggara Timur":[268,1456828,421957],"Sumatera Utara":[1379,3662589,749867],"Jawa Timur":[4009,8794599,2213709],"Sumatera Selatan":[806,2060382,588116],"Sumatera Barat":[421,1375795,377410],"DKI Jakarta":[613,1890610,361697],"Sulawesi Selatan":[825,2130969,564938],"Kalimantan Timur":[215,987299,196073],"Jambi":[203,895008,209492],"Kalimantan Tengah":[100,680716,113911],"Kalimantan Selatan":[288,994309,259391],"Banten":[1296,2993091,760984],"Kalimantan Barat":[493,1260738,357582],"Bali":[260,901583,176827],"Riau":[706,1754804,368260],"Sulawesi Tengah":[227,760270,167399],"Maluku":[105,486224,102393],"Papua Tengah":[33,282510,39922],"Papua Pegunungan":[13,241328,35146],"Bengkulu":[145,486879,107916],"Sulawesi Tenggara":[273,739308,157178],"Bangka Belitung":[102,350881,97246],"Aceh":[701,1445780,394129],"Gorontalo":[88,282418,84718],"Sulawesi Utara":[179,517184,122111],"Papua Selatan":[16,175011,47563],"Maluku Utara":[107,358624,80164],"Nusa Tenggara Barat":[817,1498254,441000],"Papua":[83,257554,50790],"Kalimantan Utara":[57,185697,45742],"Papua Barat Daya":[33,132655,20401],"Kepulauan Riau":[232,517298,118312],"Papua Barat":[48,148251,27214],"Sulawesi Barat":[177,367849,89544],"DI Yogyakarta":[432,785748,163458],"Lampung":[1133,2039290,533985],"Jawa Barat":[6306,11746597,3087192],"Jawa Tengah":[4289,7830121,1940103]}, K=[["Kab. Timor Tengah Selatan","Nusa Tenggara Timur",40048,12,81],["Kab. Sumba Barat Daya","Nusa Tenggara Timur",34228,8,69],["Kab. Sumba Timur","Nusa Tenggara Timur",22674,4,46],["Kab. Manggarai Timur","Nusa Tenggara Timur",24427,8,49],["Kab. Puncak Jaya","Papua Tengah",19010,0,39],["Kab. Manggarai Barat","Nusa Tenggara Timur",23183,11,47],["Kab. Merauke","Papua Selatan",22976,10,46],["Kab. Kupang","Nusa Tenggara Timur",28940,28,58],["Kab. Sikka","Nusa Tenggara Timur",22563,18,46],["Kab. Belu","Nusa Tenggara Timur",18007,9,37],["Kab. Timor Tengah Utara","Nusa Tenggara Timur",20153,14,41],["Kab. Flores Timur","Nusa Tenggara Timur",17589,9,36],["Kab. Alor","Nusa Tenggara Timur",17817,10,36],["Kab. Manggarai","Nusa Tenggara Timur",25912,29,52],["Kab. Ende","Nusa Tenggara Timur",18201,16,37],["Kab. Rote Ndao","Nusa Tenggara Timur",13563,7,28],["Kab. Nduga","Papua Pegunungan",10478,0,21],["Kab. Sumba Barat","Nusa Tenggara Timur",10710,3,22],["Kab. Kepulauan Tanimbar","Maluku",10389,2,21],["Kab. Malaka","Nusa Tenggara Timur",15453,13,31],["Kab. Seram Bagian Timur","Maluku",11662,6,24],["Kab. Asmat","Papua Selatan",10707,4,22],["Kab. Kepulauan Aru","Maluku",9246,2,19],["Kab. Boven Digoel","Papua Selatan",8706,1,18],["Kab. Seram Bagian Barat","Maluku",16296,17,33],["Kab. Sabu Raijua","Nusa Tenggara Timur",8114,2,17],["Kab. Sumba Tengah","Nusa Tenggara Timur",7669,1,16],["Kab. Maluku Barat Daya","Maluku",8279,2,17],["Kab. Jayawijaya","Papua Pegunungan",9609,5,20],["Kab. Maluku Tenggara","Maluku",8613,4,18],["Kab. Pegunungan Bintang","Papua Pegunungan",6776,0,14],["Kab. Ngada","Nusa Tenggara Timur",10573,9,22],["Kab. Lembata","Nusa Tenggara Timur",8152,4,17],["Kab. Buru Selatan","Maluku",7244,3,15],["Kab. Nagekeo","Nusa Tenggara Timur",10599,11,22],["Kab. Intan Jaya","Papua Tengah",5023,0,11],["Kab. Mappi","Papua Selatan",5174,1,11],["Kab. Kaimana","Papua Barat",7202,6,15],["Kab. Paniai","Papua Tengah",3991,0,8],["Kota Tual","Maluku",5723,4,12],["Kab. Teluk Bintuni","Papua Barat",5575,6,12],["Kota Ambon","Maluku",18653,32,38],["Kab. Sorong Selatan","Papua Barat Daya",4466,3,9],["Kota Kupang","Nusa Tenggara Timur",23382,42,47],["Kab. Buru","Maluku",6288,8,13],["Kab. Tolikara","Papua Pegunungan",2200,0,5],["Kab. Fakfak","Papua Barat",5159,7,11],["Kab. Yalimo","Papua Pegunungan",1737,0,4],["Kab. Mamberamo Tengah","Papua Pegunungan",1577,0,4],["Kab. Sorong","Papua Barat Daya",4791,6,10],["Kab. Maybrat","Papua Barat Daya",1982,0,4],["Kab. Teluk Wondama","Papua Barat",2017,2,5],["Kab. Deiyai","Papua Tengah",1892,1,4],["Kab. Raja Ampat","Papua Barat Daya",4609,7,10],["Kab. Yahukimo","Papua Pegunungan",1179,2,3],["Kab. Tambrauw","Papua Barat Daya",498,0,1],["Kab. Manokwari Selatan","Papua Barat",1956,4,4],["Kab. Nabire","Papua Tengah",6288,14,13],["Kab. Lanny Jaya","Papua Pegunungan",1590,6,4],["Kota Sorong","Papua Barat Daya",4055,17,9],["Kab. Mimika","Papua Tengah",3718,18,8],["Kab. Manokwari","Papua Barat",5305,23,11]];
const H={"Aceh": 110077, "Sumatera Utara": 308035, "Sumatera Barat": 116426, "Riau": 124564, "Jambi": 69024, "Sumatera Selatan": 155670, "Bengkulu": 39920, "Lampung": 170972, "Bangka Belitung": 28328, "Kepulauan Riau": 40577, "DKI Jakarta": 152737, "Jawa Barat": 835669, "Jawa Tengah": 614681, "DI Yogyakarta": 37996, "Jawa Timur": 619420, "Banten": 202729, "Bali": 68582, "Nusa Tenggara Barat": 112964, "Nusa Tenggara Timur": 127188, "Kalimantan Barat": 107535, "Kalimantan Tengah": 53989, "Kalimantan Selatan": 78453, "Kalimantan Timur": 73862, "Kalimantan Utara": 14285, "Sulawesi Utara": 43531, "Sulawesi Tengah": 57746, "Sulawesi Selatan": 177038, "Sulawesi Tenggara": 59345, "Gorontalo": 24254, "Sulawesi Barat": 33093, "Maluku": 42507, "Maluku Utara": 26598, "Papua Barat": 21768, "Papua": 12649, "Papua Barat Daya": 11883, "Papua Selatan": 31606, "Papua Tengah": 33173, "Papua Pegunungan": 14289}, S={"Jawa Timur": 42469, "Jawa Barat": 40473, "Jawa Tengah": 32048, "Sumatera Utara": 17727, "Sulawesi Selatan": 11541, "Banten": 10869, "Lampung": 9299, "Sumatera Selatan": 8861, "Nusa Tenggara Timur": 8726, "Nusa Tenggara Barat": 7968, "Riau": 7939, "Kalimantan Barat": 7686, "Aceh": 7464, "Sumatera Barat": 6788, "DKI Jakarta": 5352, "Kalimantan Selatan": 5157, "Sulawesi Tengah": 5063, "Jambi": 4768, "Kalimantan Tengah": 4619, "Sulawesi Tenggara": 4374, "Kalimantan Timur": 3682, "Sulawesi Utara": 3672, "Maluku": 3443, "Bali": 3398, "DI Yogyakarta": 3236, "Maluku Utara": 2749, "Bengkulu": 2518, "Sulawesi Barat": 2446, "Kepulauan Riau": 1994, "Gorontalo": 1653, "Papua": 1434, "Bangka Belitung": 1382, "Papua Pegunungan": 1053, "Papua Barat Daya": 971, "Papua Tengah": 943, "Papua Barat": 928, "Kalimantan Utara": 916, "Papua Selatan": 886};
const need=(a,n)=>Math.max(Math.ceil(a[1]/2000),Math.ceil((a[2]+H[n])/500));
const css=document.createElement('style');css.textContent=`
@media (min-width:900px){
 .wrap{max-width:1400px;display:grid;grid-template-columns:220px minmax(0,1fr);column-gap:26px;grid-template-rows:auto 1fr;align-content:start}
 .lengket{display:contents}
 .lengket>header{grid-column:2;grid-row:1}
 main{grid-column:2;grid-row:2;padding-top:18px}
 #nav{grid-column:1;grid-row:1/span 2;position:sticky;top:12px;align-self:start;height:calc(100vh - 24px);flex-direction:column;overflow:auto;margin:0;border:1px solid var(--line);border-radius:16px;background:var(--card);padding:12px}
 #nav::before{content:"SPPG · BGN";font-weight:800;font-size:17px;padding:4px 10px 14px}
 #nav a{border:0;border-radius:10px;padding:10px 12px}
 #nav a[aria-current=page]{background:var(--acc);color:var(--card)}
}
#nav a::before{margin-right:9px}
#nav a[href="#ringkasan"]::before{content:"🏠"}#nav a[href="#peta"]::before{content:"🗺️"}#nav a[href="#banding"]::before{content:"📊"}#nav a[href="#profil"]::before{content:"🔎"}#nav a[href="#data"]::before{content:"📋"}#nav a[href="#sasaran"]::before{content:"🏗️"}
.simbox{border:1px solid var(--acc);border-radius:12px;padding:12px;margin:12px 0}.simbox input[type=range]{width:100%;padding:0}
`;document.head.append(css);

/* ---------- simulasi penambahan SPPG di pop-up provinsi ---------- */
const bebanNow=()=>R.filter(r=>r.bl!=null&&P[r.n]).map(r=>({n:r.n,st:r.st,mk:r.mk,ps:r.bl/P[r.n][0]}));
const rank=(l,key,n)=>{const v=l.find(x=>x.n===n)[key];return l.filter(x=>x[key]<v).length+(l.filter(x=>x[key]===v).length+1)/2};
function skor(n,tambah){const l=bebanNow();const t=l.find(x=>x.n===n);t.ps=BY[n].bl/(P[n][0]+tambah);
 const all=l.map(x=>({n:x.n,s:(rank(l,'st',x.n)+rank(l,'mk',x.n)+rank(l,'ps',x.n))/3}));const s=all.find(x=>x.n===n).s;
 return{s,urut:1+all.filter(x=>x.s>s+1e-9).length,ps:t.ps}}
function simbox(n){const a=P[n],r=BY[n],butuh=need(a,n),kurang=butuh-a[0];
 const d=document.createElement('div');d.className='simbox';
 const max=Math.max(100,kurang*1.2|0);
 d.innerHTML=`<h3>Simulasi: tambah SPPG</h3><p class="mut">Data dapur 29 Desember 2026: <b>${f(a[0])}</b> unit. Perkiraan kebutuhan minimum: <b>${f(butuh)}</b> (${kurang>0?'kurang '+f(kurang):'lebih '+f(-kurang)}).</p>
 <label>Tambah dapur: <b class="v">0</b><input type="range" min="0" max="${max}" value="0"></label><div class="h"></div>`;
 const out=()=>{const t=+d.querySelector('input').value,sisa=Math.max(0,kurang-t),cov=Math.min(100,(a[0]+t)/butuh*100);
  d.querySelector('.v').textContent=f(t);let h=`<div class="trk"><i style="width:${cov}%"></i></div><p>Terpenuhi <b>${f(cov,0)}%</b> dari kebutuhan minimum, sisa kurang <b>${f(sisa)}</b>. Tambahan kapasitas standar sampai <b>${f(t*2500)}</b> porsi per hari.</p>`;
  if(r.bl!=null){const x=skor(n,0),y=skor(n,t);h+=`<p>Balita stunting per SPPG: <b>${f(x.ps,0)} → ${f(y.ps,0)}</b><br>Skor: <b>${f(x.s,1)} → ${f(y.s,1)}</b> · urutan prioritas <b>${x.urut} → ${y.urut}</b></p>`}
  h+=`<p><b>Saran:</b> ${kurang<=0?'Jangan tambah dapur di tingkat provinsi; periksa pemerataan antarkabupaten dan mutu.':t===0?'Geser untuk melihat dampaknya.':sisa===0?'Kebutuhan minimum terpenuhi; tahap berikutnya verifikasi ibu menyusui, santri, dan data kabupaten.':'Tambah bertahap, dahulukan kabupaten yang belum punya dapur, dengan syarat higiene terpenuhi.'}</p>`;
  d.querySelector('.h').innerHTML=h};
 d.querySelector('input').oninput=out;out();return d}
const showLama=show;
show=n=>{showLama(n);const pop=document.getElementById('pop');if(P[n])pop.insertBefore(simbox(n),pop.querySelector('form'))};

/* ---------- halaman baru: sasaran & lokasi ---------- */
const total=Object.values(P).reduce((a,x)=>[a[0]+x[0],a[1]+x[1],a[2]+x[2]],[0,0,0]);
let kurangT=0,lebihT=0,nK=0,nL=0;Object.entries(P).forEach(([n,a])=>{const s=need(a,n)-a[0];if(s>0){kurangT+=s;nK++}else if(s<0){lebihT-=s;nL++}});
PAGES.sasaran=['Sasaran & Lokasi',()=>`
<section class="card"><h2>Siapa yang harus dilayani</h2><div class="grid">
<div><div class="big">${f(total[1])}</div>anak sekolah PAUD–SLB (Dapodik, Oktober 2026; belum termasuk madrasah dan pesantren)</div>
<div><div class="big">${f(total[2])}</div>balita yang <b>diukur</b> pada 2024 (bukan seluruh balita)</div>
<div><div class="big">${f(4853163)}</div>sasaran ibu hamil 2024 (ibu menyusui belum tersedia)</div>
<div><div class="big">${f(286495)}</div>sekolah dan madrasah SD–SLB (November 2026), di luar PAUD</div>
<div><div class="big">300–400 ribu</div>target lansia nasional 2026 (Kemensos); 36 ribu disabilitas. Sebaran provinsi tidak tersedia.</div></div>
<div class="src">Sumber: <a target="_blank" rel="noopener" href="https://layanandata.kemkes.go.id/file/profil-kesehatan/2024/profil.pdf">Ibu hamil (Profil Kesehatan 2024)</a> · <a target="_blank" rel="noopener" href="https://www.statsindo.com/data/sosial/jumlah-sekolah/">Jumlah sekolah (Statsindo)</a> · <a target="_blank" rel="noopener" href="https://www.statsindo.com/data/pendidikan/jumlah-peserta-didik-provinsi/">Peserta didik (Statsindo, mengutip Dapodik)</a> · balita: data Teritorial 2024 · <a target="_blank" rel="noopener" href="https://www.antaranews.com/berita/5398406/300-400-ribu-lansia-dan-36-ribu-disabilitas-masuk-target-mbg-tahun-ini">Lansia dan disabilitas (ANTARA)</a> · <a target="_blank" rel="noopener" href="https://www.bgn.go.id/operasional-sppg">Daftar SPPG BGN, 29 Desember 2026</a></div></section>
<section class="card"><h2>Kebutuhan dapur per provinsi</h2><p>Kurang <b style="color:var(--hot)">${f(kurangT)}</b> dapur di ${nK} provinsi, lebih ${f(lebihT)} di ${nL} provinsi. Klik provinsi untuk simulasi.</p>
<p class="mut">Rumus: angka terbesar antara (anak sekolah ÷ 2.000) dan ((balita + ibu hamil) ÷ 500). Perkiraan awal: angka 500 dianggap batas per dapur; bila boleh lebih, kekurangannya lebih kecil.</p><div id="lProv"></div></section>
<section class="card"><h2>Simulasi: di mana dapur baru dibangun?</h2><p class="mut">Dapur diberikan satu per satu ke kabupaten dengan kekurangan balita terbesar (ibu hamil per kabupaten belum tersedia). Cakupan tabel: kabupaten di 7 provinsi dengan balita per dapur tertinggi pada data balita di atas (berbeda dari 7 prioritas skor).</p>
<label>Jumlah dapur baru <input id="nb" type="number" min="1" max="965" value="50"></label><div id="lKab"></div></section>
<section class="card"><h2>Cek pasokan sebelum membangun</h2><p class="mut">Centang hasil survei calon lokasi.</p>
<div class="tools"><label>Jarak terjauh (km) <input id="km" type="number" min="0" value="4"></label><label>Waktu antar (menit) <input id="mn" type="number" min="0" value="20"></label></div>
<div id="cek">${['Akses jalan memadai untuk distribusi','Listrik dari jaringan PLN','Air bersih layak konsumsi','Jauh dari TPA, kandang hewan, dan sumber pencemar lain','Lahan tidak dalam sengketa'].map(x=>`<label style="display:block"><input type="checkbox"> ${x}</label>`).join('')}</div><p id="hasil" class="big" style="font-size:22px"></p>
<p class="mut">Batas 6 km atau 30 menit. Koordinat dapur dan sekolah belum tersedia, jadi titik lokasi belum bisa dipetakan.</p><div class="src">Sumber syarat: <a target="_blank" rel="noopener" href="https://www.kompas.tv/nasional/625386/bgn-sampaikan-syarat-sppg-penyedia-mbg-mulai-dari-pemilihan-lokasi-hingga-ventilasi">jalan, PLN, air, pencemar (Kompas TV, SK BGN 63/2025)</a> · <a target="_blank" rel="noopener" href="https://tirto.id/link-unduh-pdf-denah-dapur-mbg-aturan-gedung-sppg-hlfT">lahan, 6 km/30 menit (Tirto, juknis BGN)</a> · <a target="_blank" rel="noopener" href="https://www.tempo.co/politik/bgn-patok-jarak-tempuh-sppg-ke-sekolah-maksimal-30-menit-2310980">rencana batas 30 menit (Tempo, 19 Des 2026)</a></div></section>`];

function daftar(el,rows,head,line){let page=0,q='';
 el.innerHTML=`<div class="tools"><input type="search" placeholder="Cari..." aria-label="Cari"></div><div class="tw"><table><thead><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody></tbody></table></div><div class="tools"><button>Sebelumnya</button><span class="mut"></span><button>Berikutnya</button></div>`;
 const[prev,next]=el.querySelectorAll('button'),info=el.querySelector('span.mut');
 const draw=()=>{const l=rows.filter(r=>String(r[0]+' '+r[1]).toLowerCase().includes(q)),n=Math.max(1,Math.ceil(l.length/10));page=Math.min(page,n-1);
  el.querySelector('tbody').innerHTML=l.slice(page*10,page*10+10).map(line).join('');info.textContent=`Halaman ${page+1} dari ${n} (${l.length} baris)`;prev.disabled=!page;next.disabled=page>=n-1};
 el.querySelector('input').oninput=e=>{q=e.target.value.toLowerCase();page=0;draw()};prev.onclick=()=>{page--;draw()};next.onclick=()=>{page++;draw()};draw()}
function sasaran(){
 daftar(document.getElementById('lProv'),Object.entries(P).map(([n,a])=>[n,'',...a,need(a,n),need(a,n)-a[0],H[n],S[n]]).sort((a,b)=>b[6]-a[6]),['Provinsi','Anak sekolah','Jumlah sekolah','Balita diukur','Ibu hamil','SPPG','Butuh','Kurang (+) / lebih (−)'],r=>`<tr><td><button data-n="${r[0]}">${r[0]}</button></td><td>${f(r[3])}</td><td>${f(r[8])}</td><td>${f(r[4])}</td><td>${f(r[7])}</td><td>${f(r[2])}</td><td>${f(r[5])}</td><td><b>${r[6]>0?'+':''}${f(r[6])}</b></td></tr>`);
 const inp=document.getElementById('nb');
 const alok=()=>{let n=Math.max(0,Math.min(965,+inp.value||0));const rows=K.map(k=>[k[0],k[1],k[3],k[4],0]);
  while(n-->0){let best=null;rows.forEach(r=>{const s=r[3]-r[2]-r[4];if(s>0&&(!best||s>best[3]-best[2]-best[4]))best=r});if(!best)break;best[4]++}
  daftar(document.getElementById('lKab'),rows.filter(r=>r[4]).sort((a,b)=>b[4]-a[4]),['Kabupaten/kota','Provinsi','SPPG sekarang','Butuh','Dapur baru','Sisa kurang'],r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><b>+${r[4]}</b></td><td>${r[3]-r[2]-r[4]}</td></tr>`)};
 inp.oninput=alok;alok();
 const cek=()=>{const jarak=+document.getElementById('km').value<=6&&+document.getElementById('mn').value<=30,boxes=[...document.querySelectorAll('#cek input')],n=boxes.filter(b=>b.checked).length;
  document.getElementById('hasil').textContent=!jarak?'⛔ Melewati batas jarak/waktu':n===boxes.length?'✅ Layak diverifikasi lebih lanjut':`⚠️ ${boxes.length-n} syarat pasokan belum dipastikan`};
 ['km','mn','cek'].forEach(i=>document.getElementById(i).oninput=cek);cek()}

/* ---------- Perbandingan: 10 provinsi per halaman ---------- */
function bagiBanding(){const h=[...document.querySelectorAll('#main h2')].find(x=>x.textContent==='Balita stunting per SPPG');if(!h)return;
 const card=h.closest('section'),rows=[...card.querySelectorAll('.hr')];let page=0,mode='';
 const bar=document.createElement('div');bar.className='tools';bar.innerHTML=`<input type="search" placeholder="Cari provinsi" aria-label="Cari provinsi"><select aria-label="Saring"><option value="">Semua provinsi</option><option value="p">7 prioritas</option></select><button type="button">Sebelumnya</button><span class="mut" style="align-self:center"></span><button type="button">Berikutnya</button>`;
 rows[0].before(bar);const q=bar.querySelector('input'),s=bar.querySelector('select'),[a,b]=bar.querySelectorAll('button'),info=bar.querySelector('span');
 const draw=()=>{const l=rows.filter(r=>r.textContent.toLowerCase().includes(q.value.toLowerCase())&&(!s.value||r.classList.contains('p'))),n=Math.max(1,Math.ceil(l.length/10));page=Math.min(page,n-1);
  rows.forEach(r=>r.hidden=true);l.slice(page*10,page*10+10).forEach(r=>r.hidden=false);info.textContent=`${page+1}/${n}`;a.disabled=!page;b.disabled=page>=n-1};
 q.oninput=s.onchange=()=>{page=0;draw()};a.onclick=()=>{page--;draw()};b.onclick=()=>{page++;draw()};draw()}

function lengkapi(){const h=location.hash.slice(1);if(h==='banding')bagiBanding();if(h==='sasaran')sasaran()}
addEventListener('hashchange',lengkapi);
route();lengkapi();
})();