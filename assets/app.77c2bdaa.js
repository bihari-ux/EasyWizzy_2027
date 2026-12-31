
"use strict";
const EMAIL="hello@example.com"; // change to your address
const $=id=>document.getElementById(id);
(function(){const el=$("ew-load"),fill=$("ew-fill"),pct=$("ew-pct"),txt=$("ew-txt");if(!el||$("ew-3d"))return;const dur=matchMedia("(prefers-reduced-motion:reduce)").matches?60:660,t0=performance.now();function tick(now){const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,2.6),v=Math.round(e*100);if(fill)fill.style.width=v+"%";if(pct)pct.textContent=v+"%";if(txt)txt.textContent=v>=88?"ASSEMBLED • READY":v>=52?"FUSING POWERS…":"UNITING POWERS…";if(p<1)requestAnimationFrame(tick);else{el.classList.add("done");setTimeout(()=>el.remove(),270)}}requestAnimationFrame(tick)})();
const say=(id,t,bad)=>{$(id).textContent=t;$(id).classList.toggle("err",!!bad)};
const save=(blob,name)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const copy=(t,id)=>{if(!t)return say(id,"Nothing to copy yet.",true);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>say(id,"Copied."),()=>say(id,"Copy was blocked. Select the text and copy it.",true))};

const TOOLS={
qr:["QR Code Generator","QR","Utilities","Create QR codes for links and text.","Enter text, pick colors and size, then download the PNG.",[["Do codes expire?","No. The text is stored in the code itself."],["Which colors scan best?","A dark foreground on a light background."]]],
image:["Image Compressor","IMG","Images","Reduce image file size in your browser.","Choose an image, adjust quality, compare sizes and download.",[["Why did my file get bigger?","It was already well compressed. Lower the quality or keep the original."],["Is animation kept?","No. Only a single frame is saved."]]],
json:["JSON Formatter","{ }","Developer","Format, minify and validate JSON.","Paste JSON, then choose Format, Minify or Validate.",[["Is my data sent anywhere?","No. It is processed on your device."],["Are very large numbers safe?","Integers above 9007199254740991 can lose precision."]]],
unit:["Unit Converter","⇄","Calculators","Convert length, weight and temperature.","Pick a measure and units, then type a value.",[["Which pound is used?","The international pound, 0.45359237 kg."],["Is temperature supported?","Yes: Celsius, Fahrenheit and Kelvin."]]]};
Object.assign(TOOLS,{
words:["Word Counter","Aa","Writing","Count words and characters.","Type or paste text. Counts update as you type.",[["How is reading time estimated?","At about 200 words per minute."]]],
pass:["Password Generator","***","Security","Create strong random passwords.","Choose a length, generate and copy.",[["Is it saved?","No. EasyWizzy does not store it."]]],
emi:["EMI Calculator","₹","Finance","Work out monthly loan payments.","Enter the amount, yearly rate and months.",[["Are fees included?","No. Ask your lender about fees and taxes."]]],
age:["Age Calculator","Age","Calculators","Find your exact age.","Choose your date of birth.",[["Which date is used?","Today on your device."]]]});
Object.assign(TOOLS,{
photo:["Form Photo Resizer","📷","Images","Resize photos to exact pixels and KB.","Choose a photo, enter the form’s limits and resize. Edges are cropped from the center to fit.",[["Will the form accept it?","Check the form’s rules for size, format and background."]]],
gst:["GST Calculator","GST","Finance","Add or remove GST from an amount.","Enter the amount and the rate on your invoice.",[["Which rate applies?","It depends on the item. Check the official GST rate list."]]],
percent:["Percentage Calculator","%","Calculators","Find percentages and changes.","Choose a question and enter A and B.",[["Can values be negative?","Yes."]]]});
const PDF={
compress:["PDF Compressor","⇩","Reduce PDF size for form uploads.","Add a PDF, type the size limit and create the file. Check that the text is readable.",["target"]],
img2pdf:["Image to PDF","IMG→","Turn JPG, PNG and WebP images into one PDF.","Add images, arrange their order and create the PDF.",["size"]],
merge:["Merge PDF","+","Join several PDFs into one.","Add two or more PDFs, arrange them and create the file.",[]],
split:["Split PDF","✂","Extract selected pages into a new PDF.","Add a PDF and type the pages you want to keep.",["pages"]],
remove:["Remove PDF Pages","−","Delete pages you do not need.","Add a PDF and type the pages to delete.",["pages"]],
rotate:["Rotate PDF","↻","Turn all or selected pages.","Add a PDF, choose the angle and pages. Leave pages empty for all.",["pages","angle"]],
pagenum:["Add Page Numbers","1·2","Number every page of a PDF.","Add a PDF and create the numbered copy.",[]],
watermark:["Watermark PDF","W","Stamp text across every page.","Add a PDF, type your text and create the file.",["text"]],
pdf2jpg:["PDF to JPG","→JPG","Save PDF pages as JPG images.","Add a PDF. Leave pages empty for all, up to 30 pages at a time.",["pages"]]};
for(const [k,v] of Object.entries(PDF))TOOLS[k]=[v[0],v[1],"PDF",v[2],v[3],[["Are my files uploaded?","No. They are processed in your browser."],["Do locked PDFs work?","No. Password-protected files are not supported."]]];
Object.assign(TOOLS,{
video:["Video Screenshot","▶","Video","Get screenshots from a short video.","Choose a video up to 15 seconds, then capture one frame or capture automatically.",[["Which videos work?","MP4 or WebM files your browser can play. Some phone formats may not open."]]],
imgconv:["Image Converter","⇆","Images","Convert images to JPG, PNG or WebP.","Choose an image and a format, then convert.",[["What happens to transparency?","JPG gets a white background."]]],
case:["Text Case Converter","aA","Writing","Change text to upper, lower or title case.","Paste text and choose a style.",[["Does Hindi change?","No. Hindi has no capital letters."]]]});
TOOLS.translate=["Translator","अ A","Writing","Translate Hindi, English and Bhojpuri text.","Choose languages, type your text and open the translation.",[["Is the translation done here?","No. It opens on Google Translate."],["Is it always accurate?","No. Check important text with a fluent speaker."]]];
Object.assign(TOOLS,{
resume:["Resume Maker","CV","Writing","Make a simple resume and save it as PDF.","Fill in your details and use Print or save as PDF.",[["Are my details stored?","No. They are cleared when you reload."]]],
sip:["SIP Calculator","SIP","Finance","Estimate SIP returns.","Enter the monthly amount, assumed return and years.",[["Are taxes and fees included?","No."]]]});
TOOLS.smile=["Smile Frame","☺","Images","Take a photo, get a smile score and a frame.","Open the camera or choose a photo, pick a frame and download.",[["Is the smile score exact?","No. It is a software estimate of a happy expression."],["Can a photo show someone’s nature?","No. The words are random compliments for fun."]]];
TOOLS.sign=["Signature Maker","✍","Images","Draw your signature and download it.","Sign in the box, then download JPG or PNG.",[["Can I set an exact KB or pixel size?","Download it, then use Form Photo Resizer. It crops to fit, so check the preview."]]];
Object.assign(TOOLS,{
profitloss:["Profit & Loss Calculator","P&L","Finance","Calculate profit, loss, margin and percentage.","Enter cost price, selling price and quantity.",[["How is profit percentage calculated?","Profit divided by Cost Price, multiplied by 100. Margin % is Profit divided by Selling Price."],["Can I check multiple items?","Yes, enter the quantity."]]],
time:["Time Calculator","⏱","Calculators","Add, subtract or find difference between times.","Choose Add, Subtract or Time Difference and enter your values.",[["Does Time Difference support overnight times?","Yes. If end time is earlier than start time, it counts across midnight."]]],
bmi:["BMI Calculator","BMI","Calculators","Check Body Mass Index and healthy weight range.","Choose cm or feet & inches, then enter height and weight.",[["What is a normal BMI?","18.5 to 24.9 for most adults."],["Is BMI medical advice?","No, it is a general screening guide."]]],
random:["Random Number Generator","1·9","Utilities","Pick random numbers on your device.","Set min, max and count, then click Generate.",[["Are numbers truly random?","Yes, generated with crypto.getRandomValues on your device."]]],
url:["URL Encoder / Decoder","%20","Developer","Encode or decode URLs and query parameters.","Paste text or a URL and choose Encode or Decode.",[["What is the difference between Encode and Encode full URL?","Encode escapes /, ? and & for query parameters; Encode full URL keeps the address structure intact."]]],
reverse:["Text Reverse","⇄","Writing","Reverse text by characters, words or lines.","Type or paste text to reverse it instantly, or pick a mode.",[["Do Hindi matras and emojis stay intact?","Yes, character clusters are preserved in modern browsers."]]]
});
const EX={profitloss:["💹","Track profit & margin",145,"rise"],time:["⏱️","Add, subtract or compare",210,"spin"],bmi:["⚖️","Check healthy BMI",165,"bounce"],random:["🎲","Pick fair numbers",280,"pop"],url:["🔗","Encode & decode URLs",200,"slide"],reverse:["🔁","Flip text & lines fast",310,"swing"],smile:["📸","Say cheese!",320,"pop"],qr:["🔳","Scan and go",225,"spin"],image:["🗜️","Same photo, smaller size",160,"squeeze"],json:["🧩","Tidy your code",215,"shake"],unit:["📏","Metres to miles",190,"swing"],words:["📝","Every word counts",245,"write"],pass:["🔐","Lock it strong",355,"shake"],emi:["🏦","Plan your loan",30,"bounce"],age:["🎂","How old today?",335,"swing"],photo:["🪪","Form ready photo",175,"pop"],gst:["🧾","Tax in a tap",42,"write"],percent:["💯","Quick maths",265,"spin"],compress:["📦","Fit the upload limit",10,"squeeze"],img2pdf:["🖼️","Photos become pages",290,"pop"],merge:["🔗","Many files, one PDF",200,"slide"],split:["✂️","Keep the pages you need",348,"swing"],remove:["🗑️","Drop extra pages",0,"shake"],rotate:["🔄","Turn it upright",140,"spin"],pagenum:["🔢","Number every page",230,"bounce"],watermark:["💧","Mark it yours",205,"bounce"],pdf2jpg:["🌄","Pages become pictures",25,"slide"],video:["🎬","Catch the best frame",275,"pop"],imgconv:["🔁","JPG, PNG or WebP",120,"spin"],case:["🔠","Fix capitals fast",255,"bounce"],translate:["🌐","Hindi, English, Bhojpuri",195,"spin"],resume:["💼","Get job ready",220,"swing"],sip:["📈","Watch savings grow",135,"rise"],sign:["✍️","Sign on screen",235,"write"]};
const card=k=>{const t=TOOLS[k],x=EX[k];return `<a class="flip" href="${k}.html" style="--h:${x[2]}"><span class="inner"><span class="face front"><b class="a-${x[3]}">${x[0]}</b><strong>${t[0]}</strong><span>${t[3]}</span><em>Click to open</em></span><span class="face back"><b class="a-${x[3]}">${x[0]}</b><strong>${x[1]}</strong><em>Open ${t[0]}</em></span></span></a>`};
const keys=["smile",...Object.keys(TOOLS).filter(k=>k!=="smile")];
$("homeCards").innerHTML=$("allCards").innerHTML=keys.map(card).join("");
$("pdfCards").innerHTML=Object.keys(PDF).map(card).join("");
$("cats").innerHTML=[...new Set(keys.map(k=>TOOLS[k][2]))].map(c=>`<h2>${c}</h2><div class="grid">${keys.filter(k=>TOOLS[k][2]===c).map(card).join("")}</div>`).join("");
$("search").oninput=e=>{const q=e.target.value.trim().toLowerCase();let n=0;[...$("homeCards").children].forEach(c=>{c.hidden=!c.textContent.toLowerCase().includes(q);n+=!c.hidden});$("none").hidden=n>0};

const PAGES={
about:["About Us","EasyWizzy offers free, simple online tools for users in India and around the world."],
contact:["Contact Us","Fill in the form and your email app will open with the message ready to send."],
privacy:["Privacy Policy","Your tool inputs and files are processed in your browser and are not uploaded by EasyWizzy. The Translator is an exception: when you press translate, your text is sent to Google. The site loads fonts and QR, PDF and face-detection libraries from third-party networks, which receive standard request data such as your IP address. If you email us, we receive what you send. This policy must be updated before analytics or ads are added."],
terms:["Terms and Conditions","Use these tools lawfully and at your own risk. They are provided as is, without warranty. You are responsible for the content you process and for keeping copies of your original files."],
disclaimer:["Disclaimer","Check important results yourself. EasyWizzy is not liable for losses arising from conversions, compressed files, QR codes or formatted data."]};

function route(){
const k=document.body.dataset.page,tool=TOOLS[k],page=PAGES[k];
const known=tool||page||["home","tools","categories","dash","pdftools"].includes(k);
document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+((page&&k!=="about"&&k!=="contact")||!known?"page":PDF[k]?"pdf":k)));
$("extra").hidden=!tool;
if(tool){$("how").textContent=tool[4];$("faq").innerHTML=tool[5].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join("");$("rel").innerHTML=keys.filter(x=>x!==k&&TOOLS[x][2]===tool[2]).concat(keys.filter(x=>x!==k&&TOOLS[x][2]!==tool[2])).slice(0,3).map(card).join("")}
if(page||!known){$("pt").textContent=page?page[0]:"404: page not found";$("pb").textContent=page?page[1]:"This address does not exist. Use the menu to go back."}
const title=tool?tool[0]:page?page[0]:k==="dash"?"Dashboard":k==="pdftools"?"PDF Tools":known?k[0].toUpperCase()+k.slice(1):"Page not found";
document.title=k==="home"?"EasyWizzy | Free Online Tools by Bihari Babu":title+" | EasyWizzy";
document.querySelector('meta[name=description]').content=tool?tool[3]:"Free online tools from EasyWizzy.";
if(tool)track(k);if(k!=="smile")stopCam();document.body.classList.toggle("cv",k==="resume");if(PDF[k])openPdf(k);if(k!=="video")$("vv").pause();if(k==="dash")dash();scrollTo(0,0)}
const day=d=>d.toLocaleDateString("en-CA");
let log={t:{},d:{}};try{const v=JSON.parse(localStorage.getItem("tm"));if(v&&v.t&&v.d)log=v}catch(e){}
function store(){try{localStorage.setItem("tm",JSON.stringify(log))}catch(e){}}
function track(k){log.t[k]=(log.t[k]||0)+1;const d=day(new Date());log.d[d]=(log.d[d]||0)+1;log.r=[{k,at:Date.now()},...(Array.isArray(log.r)?log.r:[])].slice(0,5);store()}
let dCat="All";
function bars(id,a){const ranked=a.filter(x=>x[1]>0).sort((x,y)=>y[1]-x[1]).slice(0,10);
if(!ranked.length){$(id).innerHTML="<p>Use any tool to see your most visited tools here.</p>";return}
const max=Math.max(1,...ranked.map(x=>x[1]));
$(id).innerHTML=ranked.map(([name,val])=>`<div class="bar-row"><span class="bar-name">${name}</span><div class="bar-track"><i style="width:${Math.max(4,val/max*100)}%"></i></div><span class="bar-val">${val}</span></div>`).join("")}
function renderQuick(){const q=($("dsearch").value||"").trim().toLowerCase();
const list=keys.filter(k=>(dCat==="All"||TOOLS[k][2]===dCat)&&(TOOLS[k][0]+" "+TOOLS[k][2]).toLowerCase().includes(q));
$("quick").innerHTML=list.length?list.map(k=>`<a href="${k}.html"><b>${EX[k][0]}</b>${TOOLS[k][0]}<small>${TOOLS[k][2]}</small></a>`).join(""):"<p>No tools match your filter.</p>"}
function dash(){const all=keys,n=k=>Number(log.t[k])||0,total=all.reduce((s,k)=>s+n(k),0),tried=all.filter(n).length,top=[...all].sort((a,b)=>n(b)-n(a))[0];
const cats=["All",...new Set(all.map(k=>TOOLS[k][2]))];
$("side").innerHTML='<a class="act" href="dash.html"><span>Overview</span><span>●</span></a><div class="side-lbl">Categories</div>'+
cats.map(c=>`<button type="button" class="${c===dCat?"act":""}" data-dc="${c}"><span>${c}</span><small>${c==="All"?all.length:all.filter(k=>TOOLS[k][2]===c).length}</small></button>`).join("")+
'<div class="side-lbl">Pages</div><a href="tools.html">All tools</a><a href="pdftools.html">PDF tools</a><a href="resume.html">Resume Maker</a>';
[...$("side").querySelectorAll("[data-dc]")].forEach(b=>b.onclick=()=>{dCat=b.dataset.dc;dash()});
$("d1").textContent=total;$("d2").textContent=Number(log.d[day(new Date())])||0;
$("d3").innerHTML=total?`<a href="${top}.html" style="text-decoration:underline">${TOOLS[top][0]}</a>`:"None yet";
$("d4").textContent=tried+"/"+all.length;$("dprog").style.width=(tried/all.length*100)+"%";
const h=new Date().getHours();$("hi").textContent=h<12?"Good morning":h<17?"Good afternoon":"Good evening";
renderQuick();
const rec=(Array.isArray(log.r)?log.r:[]).filter(x=>x&&TOOLS[x.k]);
$("recent").innerHTML=rec.length?rec.map(x=>`<a class="line" href="${x.k}.html"><span>${EX[x.k][0]} ${TOOLS[x.k][0]}</span><small>${new Date(Number(x.at)).toLocaleString("en-IN",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}</small></a>`).join(""):"<p>Open any tool and it will show here.</p>";
chart();
bars("bytool",all.map(k=>[EX[k][0]+" "+TOOLS[k][0],n(k)]))}
$("dsearch").oninput=renderQuick;
let days=7;
function chart(){const v=[...Array(days)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-days+1+i);return Number(log.d[day(d)])||0}),max=Math.max(1,...v),pts=v.map((y,i)=>`${i*600/(days-1)},${168-y/max*140}`);
const dots=v.map((y,i)=>`<circle cx="${i*600/(days-1)}" cy="${168-y/max*140}" r="4" fill="#8b35e8"/>`).join("");
$("chart").innerHTML=`<defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3b5bfd" stop-opacity=".35"/><stop offset="100%" stop-color="#8b35e8" stop-opacity=".02"/></linearGradient></defs><line x1="0" y1="28" x2="600" y2="28" stroke="#8883" stroke-dasharray="4"/><line x1="0" y1="98" x2="600" y2="98" stroke="#8883" stroke-dasharray="4"/><line x1="0" y1="168" x2="600" y2="168" stroke="#8883"/><polygon points="0,168 ${pts.join(" ")} 600,168" fill="url(#dg)"/><polyline points="${pts.join(" ")}" fill="none" stroke="#3b5bfd" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${days<=14?dots:""}`;
const sum=v.reduce((a,b)=>a+b,0);$("cl").textContent=`${sum} visits in the last ${days} days. Busiest day: ${Math.max(...v)}.`;$("chart").setAttribute("aria-label",$("cl").textContent)}
[...$("range").children].forEach(b=>b.onclick=()=>{days=+b.dataset.r;[...$("range").children].forEach(x=>x.classList.toggle("sel",x===b));chart()});
$("dclear").onclick=()=>{log={t:{},d:{}};store();dash()};
let mode="",list=[],pjob=0;
function openPdf(k){mode=k;const img=k==="img2pdf";$("ph").textContent=PDF[k][0];$("pd").textContent=PDF[k][2];
$("pf").accept=img?"image/jpeg,image/png,image/webp":"application/pdf,.pdf";$("pf").multiple=img||k==="merge";
["size","pages","angle","text","target"].forEach(o=>$("o-"+o).hidden=!PDF[k][4].includes(o));$("prun").textContent=k==="pdf2jpg"?"Convert to JPG":"Create PDF";clearPdf()}
function clearPdf(){pjob++;list=[];$("pf").value=$("pr").value="";$("prun").disabled=false;showList();say("pmsg","")}
function showList(){$("pout").innerHTML="";$("plist").innerHTML="";list.forEach((f,i)=>{const row=document.createElement("div");row.className="line";const n=document.createElement("span");n.textContent=f.name;row.append(n);
[["↑",-1,"Move up"],["↓",1,"Move down"],["✕",0,"Remove"]].forEach(([t,d,l])=>{const b=document.createElement("button");b.className="alt";b.textContent=t;b.setAttribute("aria-label",l);b.onclick=()=>{if(!d)list.splice(i,1);else if(list[i+d])[list[i],list[i+d]]=[list[i+d],list[i]];showList()};row.append(b)});$("plist").append(row)})}
function addFiles(files){const img=mode==="img2pdf",ok=[...files].filter(f=>img?/^image\/(jpeg|png|webp)$/.test(f.type):/\.pdf$/i.test(f.name)||f.type==="application/pdf");
const next=$("pf").multiple?list.concat(ok):ok.length?[ok[0]]:list;if(next.reduce((a,f)=>a+f.size,0)>100*1048576)return say("pmsg","Keep the total under 100 MB.",true);
list=next;showList();say("pmsg",ok.length<files.length?"Some files were skipped because of their type.":"",ok.length<files.length)}
$("pf").onchange=e=>{addFiles(e.target.files);e.target.value=""};$("pclear").onclick=clearPdf;
$("drop").ondragover=e=>{e.preventDefault();$("drop").classList.add("over")};$("drop").ondragleave=()=>$("drop").classList.remove("over");$("drop").ondrop=e=>{e.preventDefault();$("drop").classList.remove("over");addFiles(e.dataTransfer.files)};
function pages(text,n,all){if(!text.trim()){if(all)return[...Array(n).keys()];throw new Error("Type the page numbers.")}const out=new Set();for(const part of text.split(",")){const m=part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/),a=m&&+m[1],b=m&&+(m[2]||m[1]);if(!m||a<1||b<a||b>n)throw new Error(`Use page numbers from 1 to ${n}, such as 1-3,5.`);for(let i=a;i<=b;i++)out.add(i-1)}return[...out]}
function stamp(page,text,font,size,pos,extra){const L=PDFLib,a=(page.getRotation().angle%360+360)%360,c=page.getCropBox(),W=c.width,H=c.height,vw=a%180?H:W,vh=a%180?W:H,[u,v]=pos(vw,vh),[x,y]=a===90?[W-v,u]:a===180?[W-u,H-v]:a===270?[v,H-u]:[u,v];page.drawText(text,{x:c.x+x,y:c.y+y,size,font,rotate:L.degrees(a+(extra||0)),color:L.rgb(.4,.4,.45),opacity:extra?.3:1})}
$("prun").onclick=async()=>{const me=++pjob,k=mode,files=[...list];$("pout").innerHTML="";
if(!files.length||(k==="merge"&&files.length<2))return say("pmsg",k==="merge"?"Add at least two PDFs.":"Add a file first.",true);
if(!window.PDFLib||((k==="pdf2jpg"||k==="compress")&&!window.pdfjsLib))return say("pmsg","The PDF library did not load. Check your connection and reload.",true);
$("prun").disabled=true;say("pmsg","Working…");
try{const {PDFDocument,StandardFonts}=PDFLib;
if(k==="compress"){const max=+$("pkb").value*1024;if(!(max>=20480))throw new Error("Type a target of 20 KB or more.");if(files[0].size<=max){say("pmsg",`Your PDF is already ${kb(files[0].size)}, within the target.`);return}
pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const doc=await pdfjsLib.getDocument({data:await files[0].arrayBuffer(),isEvalSupported:false}).promise;if(doc.numPages>30)throw new Error("Use a PDF of 30 pages or fewer.");
for(const [scale,q] of [[2,.75],[1.6,.65],[1.3,.55],[1,.5],[.8,.4]]){const out=await PDFDocument.create();
for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i),base=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(scale,3000/Math.max(base.width,base.height))}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;if(me!==pjob)return;const im=await out.embedJpg(c.toDataURL("image/jpeg",q));out.addPage([base.width,base.height]).drawImage(im,{x:0,y:0,width:base.width,height:base.height})}
const bytes=await out.save();if(me!==pjob)return;if(bytes.length<=max){save(new Blob([bytes],{type:"application/pdf"}),"easywizzy-compressed.pdf");say("pmsg",`Done. ${kb(files[0].size)} reduced to ${kb(bytes.length)}. Download started.`);return}}
say("pmsg","Could not reach that size. Try a higher target or split the PDF.",true)}
else if(k==="pdf2jpg"){pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const doc=await pdfjsLib.getDocument({data:await files[0].arrayBuffer(),isEvalSupported:false}).promise,sel=pages($("pr").value,doc.numPages,true);if(sel.length>30)throw new Error("Choose up to 30 pages at a time.");
for(const i of sel){const pg=await doc.getPage(i+1),base=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(2,3000/Math.max(base.width,base.height))}),c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;const blob=await new Promise(r=>c.toBlob(r,"image/jpeg",.9));if(me!==pjob)return;const b=document.createElement("button");b.textContent="Download page "+(i+1);b.onclick=()=>save(blob,`page-${i+1}.jpg`);$("pout").append(b)}
say("pmsg","Your images are ready.")}else{
let out=await PDFDocument.create();
if(k==="img2pdf"){for(const f of files){const bmp=await createImageBitmap(f),sc=Math.min(1,3000/Math.max(bmp.width,bmp.height)),c=document.createElement("canvas"),x=c.getContext("2d");c.width=Math.round(bmp.width*sc);c.height=Math.round(bmp.height*sc);x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(bmp,0,0,c.width,c.height);bmp.close();
const im=await out.embedJpg(c.toDataURL("image/jpeg",.92));const fit=$("psize").value==="fit",land=im.width>im.height,W=fit?im.width*.75:land?841.89:595.28,H=fit?im.height*.75:land?595.28:841.89,m=fit?0:28,z=Math.min((W-2*m)/im.width,(H-2*m)/im.height);out.addPage([W,H]).drawImage(im,{x:(W-im.width*z)/2,y:(H-im.height*z)/2,width:im.width*z,height:im.height*z})}}
else if(k==="merge"){for(const f of files){const src=await PDFDocument.load(await f.arrayBuffer());(await out.copyPages(src,src.getPageIndices())).forEach(x=>out.addPage(x))}}
else{const src=await PDFDocument.load(await files[0].arrayBuffer()),n=src.getPageCount();
if(k==="split"||k==="remove"){let sel=pages($("pr").value,n);if(k==="remove")sel=[...Array(n).keys()].filter(i=>!sel.includes(i));if(!sel.length)throw new Error("You cannot remove every page.");(await out.copyPages(src,sel)).forEach(x=>out.addPage(x))}
else{out=src;const all=out.getPages(),font=await out.embedFont(StandardFonts.HelveticaBold);
if(k==="rotate")pages($("pr").value,n,true).forEach(i=>all[i].setRotation(PDFLib.degrees((all[i].getRotation().angle+ +$("pa").value)%360)));
if(k==="pagenum")all.forEach((pg,i)=>stamp(pg,String(i+1),font,11,w=>[w/2-4,22]));
if(k==="watermark"){const t=$("pw").value.trim();if(!t)throw new Error("Type the watermark text.");try{font.encodeText(t)}catch(e){throw new Error("Use English letters and common symbols.")}
all.forEach(pg=>{const c=pg.getCropBox(),size=Math.min(c.width,c.height)*.8/font.widthOfTextAtSize(t,1),half=font.widthOfTextAtSize(t,size)*.354;stamp(pg,t,font,size,(w,h)=>[w/2-half,h/2-half],45)})}}}
const bytes=await out.save();if(me!==pjob)return;save(new Blob([bytes],{type:"application/pdf"}),`easywizzy-${k}.pdf`);say("pmsg",`Done. ${out.getPageCount()} pages, ${kb(bytes.length)}. Download started.`)}}
catch(e){if(me===pjob)say("pmsg",/encrypt|password/i.test(e.message)?"This PDF is password-protected and is not supported.":/^(Type|Use|Choose|You)/.test(e.message)?e.message:"Could not process this file. It may be damaged.",true)}
finally{if(me===pjob)$("prun").disabled=false}};
let cam=null,camJob=0;
function stopCam(){camJob++;if(cam)cam.getTracks().forEach(t=>t.stop());cam=null;$("sv").srcObject=null;$("sv").hidden=$("ssnap").hidden=true;$("sopen").hidden=false}
onhashchange=route;route();
if($("backbtn"))$("backbtn").onclick=()=>{let same=false;try{same=!!document.referrer&&(location.protocol==="file:"||new URL(document.referrer).origin===location.origin)}catch(e){}if((same||(location.protocol==="file:"&&!document.referrer))&&history.length>1){history.back();return}location.href="index.html"};
$("cf").onsubmit=e=>{e.preventDefault();location.href=`mailto:${EMAIL}?subject=${encodeURIComponent($("cs").value+" from "+$("cn").value)}&body=${encodeURIComponent($("cm").value)}`};

$("cmail").textContent=EMAIL;$("cc").onclick=()=>copy(EMAIL,"cmsg");

/* QR */
const QT={URL:["Website URL"],Text:["Your text"],Email:["Email address","Message"],Phone:["Phone number"],SMS:["Phone number","Message"],WiFi:["Network name","Password (WPA)"]};
let qtype="URL",matrix=null,logo=null;
function payload(){const a=$("qt").value,b=$("qb").value,w=v=>v.replace(/([\\;,:"])/g,"\\$1");
if(qtype==="Email")return `mailto:${a}?body=${encodeURIComponent(b)}`;
if(qtype==="Phone")return "tel:"+a;
if(qtype==="SMS")return `SMSTO:${a}:${b}`;
if(qtype==="WiFi")return `WIFI:T:${b?"WPA":"nopass"};S:${w(a)};P:${w(b)};;`;
return a}
function drawQR(){
const text=payload(),size=+$("qs").value,c=$("qc");$("qsv").textContent=size;
c.hidden=true;$("qd").disabled=$("qsvg").disabled=true;
if(!$("qt").value.trim())return say("qm","Type something to create your code.");
if(!window.qrcode)return say("qm","The QR library did not load. Check your connection and reload.",true);
try{
qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];
const q=qrcode(0,logo?"H":$("ec").value);q.addData(text,"Byte");q.make();
const n=q.getModuleCount(),cell=Math.max(1,Math.floor(size/(n+8))),off=Math.floor((size-cell*n)/2),x=c.getContext("2d");
c.width=c.height=size;x.fillStyle=$("bg").value;x.fillRect(0,0,size,size);x.fillStyle=$("fg").value;
for(let r=0;r<n;r++)for(let i=0;i<n;i++)if(q.isDark(r,i))x.fillRect(off+i*cell,off+r*cell,cell,cell);
if(logo){const b=size*.2,m=(size-b)/2;x.fillStyle="#fff";x.fillRect(m-6,m-6,b+12,b+12);x.drawImage(logo,m,m,b,b)}
c.hidden=false;$("qd").disabled=$("qsvg").disabled=false;matrix=q;
const lum=h=>[1,3,5].reduce((s,i,j)=>s+parseInt(h.slice(i,i+2),16)*[.299,.587,.114][j],0);
const weak=lum($("bg").value)-lum($("fg").value)<100;
say("qm",weak?"These colors may not scan. Use dark on light.":"QR code ready.",weak);
}catch(e){say("qm","That text is too long for a QR code. Shorten it.",true)}}
["qt","fg","bg","qs"].forEach(i=>$(i).oninput=drawQR);
$("qd").onclick=()=>$("qc").toBlob(b=>save(b,"easywizzy-qr.png"));
$("qcopy").onclick=()=>copy($("qt").value&&payload(),"qm");

/* Image */
let file=null,out=null,run=0;
const kb=n=>n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(2)+" MB";
function resetImg(msg,bad){run++;file=out=null;$("if").value="";$("ip").hidden=true;$("ip").removeAttribute("src");$("id").disabled=true;say("im",msg||"No image selected.",bad)}
async function compress(){
if(!file)return;const me=++run,f=file;$("id").disabled=true;say("im","Compressing…");
try{
const bmp=await createImageBitmap(f);
if(bmp.width*bmp.height>4e7){bmp.close();return resetImg("This image is over 40 megapixels. Choose a smaller one.",true)}
const c=document.createElement("canvas"),x=c.getContext("2d"),type=$("it").value;c.width=bmp.width;c.height=bmp.height;
if(type==="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}
x.drawImage(bmp,0,0);bmp.close();
const b=await new Promise(r=>c.toBlob(r,type,$("iq").value/100));
if(me!==run)return;if(!b)throw 0;
out=b;URL.revokeObjectURL($("ip").src);$("ip").src=URL.createObjectURL(b);$("ip").hidden=false;$("id").disabled=false;
const p=(1-b.size/f.size)*100;
say("im",`Original ${kb(f.size)}, new ${kb(b.size)}. ${p>=0?p.toFixed(1)+"% smaller":(-p).toFixed(1)+"% larger: lower the quality"}.`,p<0);
}catch(e){if(me===run)resetImg("This image could not be read. Try another file.",true)}}
$("if").onchange=e=>{const f=e.target.files[0];if(!f)return;
if(!/^image\/(jpeg|png|webp)$/.test(f.type))return resetImg("Choose a JPG, PNG or WebP file.",true);
if(f.size>25*1048576)return resetImg("The file is over 25 MB. Choose a smaller one.",true);
file=f;compress()};
$("iq").oninput=()=>$("iqv").textContent=$("iq").value;
$("iq").onchange=$("it").onchange=compress;
$("ir").onclick=()=>resetImg();
$("id").onclick=()=>out&&save(out,file.name.replace(/\.\w+$/,"")+"-compressed."+(out.type.split("/")[1]));

/* JSON */
document.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{
const a=b.dataset.j,t=$("jt").value;
if(a==="clear"){$("jt").value="";return say("jm","Editor cleared.")}
if(a==="copy")return copy(t,"jm");
let data;
try{data=JSON.parse(t)}catch(e){
const m=e.message.match(/position (\d+)/);let where="";
if(m){const before=t.slice(0,+m[1]).split("\n");where=` (line ${before.length}, column ${before.pop().length+1})`}
return say("jm","Invalid JSON"+where+": "+e.message,true)}
if(a==="format")$("jt").value=JSON.stringify(data,null,2);
if(a==="min")$("jt").value=JSON.stringify(data);
if(a==="save")save(new Blob([t],{type:"application/json"}),"easywizzy.json");
say("jm",a==="save"?"Download started.":"Valid JSON.")});

/* Units: factor to base unit (meter, kilogram) */
const U={Length:{Meter:1,Kilometer:1000,Centimeter:.01,Millimeter:.001,Mile:1609.344,Foot:.3048,Inch:.0254},
Weight:{Kilogram:1,Gram:.001,Milligram:1e-6,Pound:.45359237,Ounce:.028349523125},
Temperature:{Celsius:1,Fahrenheit:1,Kelvin:1}};
function convert(){
const cat=$("uc").value,v=parseFloat($("ua").value),f=$("uf").value,t=$("ut").value;say("um","");$("ub").value="";
if(!Number.isFinite(v))return say("um","Enter a number.",true);
let r;
if(cat==="Temperature"){
const c=f==="Fahrenheit"?(v-32)*5/9:f==="Kelvin"?v-273.15:v;
if(c<-273.15-1e-9)return say("um","That is below absolute zero.",true);
r=t==="Fahrenheit"?c*9/5+32:t==="Kelvin"?c+273.15:c}
else r=v*U[cat][f]/U[cat][t];
$("ub").value=Number(r.toPrecision(12))}
function units(){const list=Object.keys(U[$("uc").value]);$("uf").innerHTML=$("ut").innerHTML=list.map(n=>`<option>${n}</option>`).join("");$("ut").selectedIndex=1;convert()}
$("uc").onchange=units;$("ua").oninput=$("uf").onchange=$("ut").onchange=convert;
$("us").onclick=()=>{[$("uf").value,$("ut").value]=[$("ut").value,$("uf").value];convert()};
$("ur").onclick=()=>{$("uc").selectedIndex=0;$("ua").value=1;units()};
units();

let hc="All";
function homeFilter(){const q=$("search").value.trim().toLowerCase();let n=0;[...$("homeCards").children].forEach((c,i)=>{const cat=TOOLS[keys[i]][2];c.hidden=!(c.textContent.toLowerCase()+cat.toLowerCase()).includes(q)||(hc!=="All"&&cat!==hc);n+=!c.hidden});$("none").hidden=n>0}
const COL={PDF:"#e5484d",Images:"#0a8f6a",Finance:"#c77700",Writing:"#2563eb",Calculators:"#0891b2",Utilities:"#7c3aed",Developer:"#0f766e",Video:"#be185d"};
[...$("homeCards").children].forEach((c,i)=>{const v=COL[TOOLS[keys[i]][2]];if(v)c.style.setProperty("--c",v)});
["All",...new Set(keys.map(k=>TOOLS[k][2]))].forEach(n=>{const b=document.createElement("button");b.className="alt"+(n===hc?" sel":"");b.textContent=n;b.onclick=()=>{hc=n;[...$("hcat").children].forEach(x=>x.classList.toggle("sel",x===b));homeFilter()};$("hcat").append(b)});
$("search").oninput=homeFilter;

const pad=$("pad"),pd=pad.getContext("2d");let last=null,inked=false;
const at=e=>{const r=pad.getBoundingClientRect();return[(e.clientX-r.left)*pad.width/r.width,(e.clientY-r.top)*pad.height/r.height]};
function line(a,b){pd.strokeStyle=$("ink").value;pd.lineWidth=+$("pen").value;pd.lineCap=pd.lineJoin="round";pd.beginPath();pd.moveTo(...a);pd.lineTo(...b);pd.stroke();inked=true}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);last=at(e);line(last,[last[0]+.1,last[1]])};
pad.onpointermove=e=>{if(!last)return;const p=at(e);line(last,p);last=p};
pad.onpointerup=pad.onpointercancel=()=>last=null;
$("sclr").onclick=()=>{pd.clearRect(0,0,pad.width,pad.height);inked=false;say("sgm","Sign inside the box.")};
function sigSave(type){if(!inked)return say("sgm","Draw your signature first.",true);const c=document.createElement("canvas"),x=c.getContext("2d");c.width=pad.width;c.height=pad.height;if(type==="jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(pad,0,0);c.toBlob(b=>{save(b,"signature."+(type==="jpeg"?"jpg":"png"));say("sgm",`Download started: ${kb(b.size)}, 600 × 200 px.`)},"image/"+type,.9)}
$("sjpg").onclick=()=>sigSave("jpeg");$("spng").onclick=()=>sigSave("png");

const nv=document.querySelector("header nav");$("menu").onclick=()=>$("menu").setAttribute("aria-expanded",nv.classList.toggle("open"));
nv.addEventListener("click",e=>{if(e.target.closest("a")){nv.classList.remove("open");$("menu").setAttribute("aria-expanded",false)}});

const WORDS=["Your smile can brighten someone’s day.","You bring warmth wherever you go.","Keep shining, the world needs your light.","A kind heart looks good on you.","Today is lucky to have you in it.","Stay cheerful, good things are coming."];
const FR=[["#3b5bfd","#8b35e8"],["#8a6418","#e8c35a"],["#14532d","#4caf6a"],["#c2255c","#ff8fab"]];
let pic=null,score=null,word=WORDS[0],sjob=0,faceReady=null;
function loadFace(){if(!faceReady)faceReady=new Promise((ok,no)=>{const e=document.createElement("script");e.src="https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/dist/face-api.js";e.onload=ok;e.onerror=no;document.head.append(e)}).then(()=>{const u="https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/model/";return Promise.all([faceapi.nets.tinyFaceDetector.loadFromUri(u),faceapi.nets.faceExpressionNet.loadFromUri(u)])}).catch(e=>{faceReady=null;throw e});return faceReady}
function frame(){if(!pic)return;const c=$("sc"),x=c.getContext("2d"),col=FR[$("sfr").value],g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,col[0]);g.addColorStop(1,col[1]);x.fillStyle=g;x.fillRect(0,0,1080,1350);
x.fillStyle="#fff";x.fillRect(45,45,990,1260);const k=Math.min(930/pic.width,930/pic.height);x.fillStyle="#f1f1f6";x.fillRect(75,75,930,930);x.drawImage(pic,75+(930-pic.width*k)/2,75+(930-pic.height*k)/2,pic.width*k,pic.height*k);
x.textAlign="center";x.fillStyle=col[0];x.font="bold 60px system-ui";x.fillText($("sn").value.trim()||"Lovely moment",540,1095,900);x.font="bold 44px system-ui";x.fillText(score===null?"Keep smiling ☺":`Smile score: ${score}%`,540,1170,900);x.fillStyle="#333";x.font="36px system-ui";x.fillText(word,540,1245,910);c.hidden=false;$("ssave").hidden=true;$("sd").disabled=$("swords").disabled=false}
async function usePic(src){const me=++sjob;pic=src;score=null;word=WORDS[Math.floor(Math.random()*WORDS.length)];frame();say("sm2","Checking your smile…");
try{await loadFace();const r=await faceapi.detectSingleFace(src,new faceapi.TinyFaceDetectorOptions()).withFaceExpressions();if(me!==sjob)return;if(r)score=Math.round(r.expressions.happy*100);frame();say("sm2",r?"Your photo is ready.":"No face found, so there is no score. Try a clear front-facing photo.",!r)}catch(e){if(me===sjob)say("sm2","Smile check could not load. You can still download the framed photo.",true)}}
function canvasFrom(el,w,h){const k=Math.min(1,1600/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext("2d").drawImage(el,0,0,c.width,c.height);return c}
$("sopen").onclick=async()=>{stopCam();const me=camJob;try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});if(me!==camJob){st.getTracks().forEach(t=>t.stop());return}cam=st;$("sv").srcObject=st;$("sv").hidden=$("ssnap").hidden=false;$("sopen").hidden=true}catch(e){const why=!window.isSecureContext||!navigator.mediaDevices?"The live camera needs an HTTPS website or localhost.":e.name==="NotAllowedError"?"Camera permission is blocked. Allow it in your browser settings.":e.name==="NotFoundError"?"No camera was found.":"The live camera could not start. Close other apps using it.";say("sm2",why+" You can use the Phone camera button instead.",true)}};
$("ssnap").onclick=()=>{const v=$("sv");if(!v.videoWidth)return say("sm2","Camera is still starting. Try again.",true);const c=canvasFrom(v,v.videoWidth,v.videoHeight);stopCam();usePic(c)};
$("sf").onchange=$("sphone").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;stopCam();try{const b=await createImageBitmap(f);usePic(canvasFrom(b,b.width,b.height));b.close()}catch(err){say("sm2","This photo could not be read.",true)}};
$("sfr").onchange=$("sn").oninput=frame;
$("swords").onclick=()=>{word=WORDS[(WORDS.indexOf(word)+1)%WORDS.length];frame()};
$("sd").onclick=()=>{$("simg").src=$("sc").toDataURL("image/png");$("ssave").hidden=false;$("sc").toBlob(b=>save(b,"easywizzy-smile.png"))};

$("yr").textContent=Math.max(2027,new Date().getFullYear());$("totop").onclick=()=>scrollTo({top:0,behavior:"smooth"});

const RFIELDS=["Name","Role","City","Phone","Email","Portfolio","Linkedin","Github","Summary","Skills","Projects","Experience","Education","Achievements","Certs","Lang"];
const RPRESETS={
mern:{
Name:"RAHUL KUMAR SHARMA",
Role:"",
City:"Gurugram, 122022, Haryana",
Phone:"+91 98765 43210",
Email:"rahul.sharma@gmail.com",
Portfolio:"https://portfolio-demo.vercel.app",
Linkedin:"https://linkedin.com/in/rahul-sharma-dev",
Github:"https://github.com/rahul-sharma-dev",
Summary:"Full-Stack MERN Developer with 1+ year of hands-on experience building and deploying scalable web applications, including production systems involving secure data handling and visualization. Proficient in Node.js, Express.js, MongoDB, and React.js, with strong expertise in REST API development, JWT-based authentication, and performance optimization. Experienced integrating third-party services (media storage, email, OAuth) to enhance product functionality and user experience. Skilled with Git, Docker, and cloud deployment workflows across Vercel, Render, and Railway.",
Skills:"- Languages: JavaScript (ES6+), TypeScript, HTML5, CSS3\n- Frontend: React.js, Next.js, Redux Toolkit, Redux-Saga, React Router, Tailwind CSS, MUI, Bootstrap\n- Backend: Node.js, Express.js, JWT Authentication, Nodemailer, MVC Architecture\n- Databases: MongoDB, PostgreSQL\n- Storage & Media: Cloudinary, Multer\n- Architecture: SaaS, CMS, Admin Panels, RESTful API Design\n- Integrations: OAuth 2.0, Third-Party REST APIs\n- Tools & Deployment: Git/GitHub, Docker, Vercel, Netlify, Render, Railway",
Projects:"ShopSphere | E-Commerce Web Application (Live: ShopSphere)\n- Built a full-featured e-commerce web application using React.js, Redux Toolkit, and Redux-Saga for scalable state management.\n- Implemented seamless navigation with React Router and optimized large product listings for faster rendering.\n- Integrated RESTful APIs and interactive UI components to enable real-time data updates.\n\nBabyCare | School Management Web Application (Live: BabyCare)\n- Built a scalable school web application using the MERN stack for efficient data management and parent communication.\n- Designed clean navigation and optimized large data listings to improve performance and usability.\n- Integrated RESTful APIs and role-based dashboards for teachers and admins.\n\nMinor Projects\n- Weather App - React.js, Weather API, real-time updates, responsive UI | weatherapp-demo.vercel.app\n- GreenCart - MERN stack online shopping and delivery web application | greencart-demo.vercel.app\n- Wanderlust - MERN stack travel booking web application with modern UI | wanderlust-demo.onrender.com",
Experience:"Knowledge Spatial Private Limited - MERN Stack Developer | June 2025 - Present\n- Build and maintain production-grade web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) for real-world clients.\n- Contribute to secure, scalable enterprise projects involving sensitive data handling and visualization.\n- Design and develop RESTful APIs and integrate frontend with backend services for seamless functionality.\n- Implement authentication (JWT), data management, and performance optimization for high-reliability applications.\n- Debug and resolve issues across the stack and collaborate with cross-functional teams for on-time delivery.\n\nS.O Infotech Private Limited - MERN Stack Trainee | Dec 2024 - May 2025\n- Completed 6 months of intensive MERN stack training followed by hands-on production development.\n- Built real-world full-stack applications and REST APIs using MongoDB, Express.js, React.js, and Node.js under mentorship.",
Education:"B.Tech, Computer Science Engineering | Dr. A.P.J Abdul Kalam Technical University | 2021 - 2025 | CGPA: 7.8\nClass XII (PCM - CBSE) | Kendriya Vidyalaya, Gurugram | 2021 | 86.4%\nClass X (CBSE) | Kendriya Vidyalaya, Gurugram | 2019 | 89.2%",
Achievements:"- Diagnosed and resolved complex production bugs, improving application performance and stability in live projects.\n- Owned key modules end-to-end — from development through cloud deployment — ensuring high-quality delivery.\n- Collaborated closely with cross-functional teams to consistently deliver scalable solutions on schedule.",
Certs:"- Full Stack Web Development (MERN) Certification — Apna College (2024)\n- JavaScript Algorithms & Data Structures — freeCodeCamp",
Lang:"English (Fluent), Hindi (Native)"
},
fresher:{
Name:"AARAV KUMAR",
Role:"B.Tech Graduate | Software & Web Developer",
City:"Patna, 800001, Bihar",
Phone:"+91 98765 43210",
Email:"aarav.kumar@gmail.com",
Portfolio:"https://aarav-portfolio.vercel.app",
Linkedin:"https://linkedin.com/in/aarav-kumar",
Github:"https://github.com/aarav-kumar",
Summary:"Motivated Computer Science graduate with strong foundation in web development, Python, JavaScript, and SQL. Quick learner with hands-on internship and academic project experience seeking an entry-level software developer role to build reliable products.",
Skills:"- Languages: JavaScript (ES6+), Python, HTML5, CSS3, SQL\n- Frontend: React.js, Tailwind CSS, Bootstrap, Responsive Design\n- Backend & DB: Node.js, Express.js, MySQL, MongoDB\n- Tools: Git, GitHub, VS Code, Postman, MS Excel",
Projects:"Smart Student Portal | HTML, CSS, JavaScript, MySQL\n- Created a student attendance, timetable, and notice board web app used by 120+ classmates.\n- Added instant search, filter, and printable PDF report export.\n\nPersonal Expense Tracker | React.js, LocalStorage\n- Built a daily budget tracker with category breakdown and monthly chart summary.",
Experience:"BrightApps Technologies - Web Development Intern | May 2025 - Jul 2025\n- Built responsive landing pages and interactive forms using HTML, CSS, and JavaScript.\n- Reduced page load time by 30% by compressing assets and cleaning unused code.\n- Collaborated with senior developers on testing and bug fixes using Git.",
Education:"B.Tech, Computer Science Engineering | Bihar Engineering University | 2021 - 2025 | CGPA: 8.2/10\nClass XII (PCM - BSEB) | Patna Collegiate School | 2021 | 84.6%\nClass X (CBSE) | DAV Public School, Patna | 2019 | 90.0%",
Achievements:"- Winner, Inter-College Hackathon 2024 for Best Utility Web Prototype.\n- Solved 250+ DSA coding problems across LeetCode and HackerRank.",
Certs:"- Responsive Web Design Certification — freeCodeCamp (2024)\n- Python Programming Fundamentals — Coursera (2024)",
Lang:"English (Fluent), Hindi (Native)"
},
office:{
Name:"ROHIT SINGH",
Role:"Accounts & Office Executive",
City:"Lucknow, 226001, Uttar Pradesh",
Phone:"+91 99887 76655",
Email:"rohit.singh@gmail.com",
Portfolio:"",
Linkedin:"https://linkedin.com/in/rohit-singh-accounts",
Github:"",
Summary:"Detail-oriented Commerce graduate with 2+ years of hands-on experience in TallyPrime, GST return filing, billing, bank reconciliation, and office administration. Accurate in maintaining ledgers, vendor payments, and monthly MIS reports.",
Skills:"- Accounting: TallyPrime, GST Billing, Ledger Scrutiny, Bank Reconciliation, TDS\n- Taxation: GSTR-1, GSTR-3B Preparation, E-Way Bill, E-Invoicing\n- Office & Data: MS Excel (VLOOKUP, Pivot Tables, Formulas), MS Word, PowerPoint\n- Administration: Petty Cash, Salary Sheets, Vendor Follow-ups, Filing",
Projects:"Automated Monthly MIS & Expense Tracker | MS Excel\n- Designed linked monthly sales, GST, and petty cash dashboards, saving 4 hours every week.",
Experience:"Sharma Traders & Distributors - Accounts Executive | Apr 2024 - Present\n- Managed daily sales/purchase vouchers, bank reconciliation, and party ledgers in TallyPrime.\n- Prepared monthly GSTR-1 and GSTR-3B data for 180+ B2B invoices with 100% on-time filing.\n- Handled vendor payments, employee attendance, and salary sheets in MS Excel.\n\nApex Coaching Centre - Office Assistant | May 2023 - Mar 2024\n- Maintained student fee registers, payment receipts, and daily enquiry records.\n- Coordinated office correspondence, document verification, and parent support.",
Education:"B.Com (Honours) | University of Lucknow | 2020 - 2023 | 72.5%\nClass XII (Commerce - UP Board) | Government Jubilee Inter College | 2020 | 81.0%\nClass X (UP Board) | Government Jubilee Inter College | 2018 | 84.5%",
Achievements:"- Zero audit discrepancies across 2 consecutive financial years.\n- Recognized for streamlining invoice verification and reducing payment turnaround time.",
Certs:"- TallyPrime with GST Certification — NIELIT (2023)\n- Course on Computer Concepts (CCC) — Grade A",
Lang:"Hindi (Native), English (Fluent)"
},
sales:{
Name:"ANANYA GUPTA",
Role:"Business Development & Marketing Executive",
City:"Jaipur, 302001, Rajasthan",
Phone:"+91 97654 32109",
Email:"ananya.gupta@gmail.com",
Portfolio:"",
Linkedin:"https://linkedin.com/in/ananya-gupta-sales",
Github:"",
Summary:"Result-driven Sales & Marketing professional with strong client communication, B2B lead generation, and digital campaign skills. Proven track record of exceeding monthly targets and building long-term client relationships.",
Skills:"- Sales: B2B & B2C Sales, Lead Generation, Cold Outreach, Client Demos, Negotiation\n- Marketing: Meta Ads, WhatsApp Campaigns, Social Media Strategy, Content Planning\n- Tools: HubSpot CRM, Google Analytics, Canva, MS PowerPoint, MS Excel",
Projects:"Festive Retail Lead Funnel | Meta Ads, Google Forms, Canva\n- Created a targeted local campaign that generated 350+ qualified customer enquiries in 3 weeks.",
Experience:"GrowthReach Digital - Business Development Executive | Mar 2024 - Present\n- Generated 40+ qualified B2B leads monthly via LinkedIn outreach and client referrals.\n- Exceeded quarterly revenue target by 118% through consultative demos and timely follow-ups.\n- Managed end-to-end CRM pipeline and post-onboarding client retention.\n\nUrbanKart Retail - Marketing Intern | Jul 2023 - Feb 2024\n- Executed social media promotions, catalog updates, and festive discount campaigns.\n- Improved local ad click-through rate by 24% through A/B creative testing.",
Education:"BBA (Marketing) | University of Rajasthan | 2020 - 2023 | 76.0%\nClass XII (Commerce - CBSE) | Maharani Gayatri Devi School | 2020 | 87.2%\nClass X (CBSE) | Maharani Gayatri Devi School | 2018 | 89.0%",
Achievements:"- Awarded Top Performer Q3 2024 for achieving highest monthly client conversions.\n- Built and managed 60+ active B2B client accounts with 92% retention.",
Certs:"- Fundamentals of Digital Marketing — Google Digital Garage\n- HubSpot Inbound Sales Certification",
Lang:"English (Fluent), Hindi (Native)"
}
};
let rTpl="ats",rCur="mern";
function loadRPreset(k){rCur=k;const p=RPRESETS[k];if(!p)return;RFIELDS.forEach(f=>$("r"+f).value=p[f]||"");[...$("rpreset").children].forEach(b=>b.classList.toggle("sel",b.dataset.p===k));resume()}
function rText(parent,text){
const re=/(https?:\/\/[^\s|]+|(?:[a-z0-9-]+\.)+(?:vercel\.app|onrender\.com|netlify\.app|github\.io|com|in|org)(?:\/[^\s|]*)?)/gi;
let last=0,m;
while((m=re.exec(text))!==null){
if(m.index>last)parent.append(document.createTextNode(text.slice(last,m.index)));
const raw=m[0],a=document.createElement("a");
a.href=/^https?:\/\//i.test(raw)?raw:"https://"+raw;
a.target="_blank";a.rel="noopener noreferrer";a.textContent=raw;parent.append(a);
last=re.lastIndex}
if(last<text.length)parent.append(document.createTextNode(text.slice(last)))}
function rBlock(parent,title,text,kind){if(!text.trim())return;const h=document.createElement("h3");h.textContent=title;parent.append(h);
if(kind==="tags"){const box=document.createElement("div");box.className="rtags";text.split(/[,\n]+/).map(s=>s.replace(/^[-•*]\s+/,"").replace(/^[^:]+:\s*/,"").trim()).filter(Boolean).forEach(s=>{const sp=document.createElement("span");sp.textContent=s;box.append(sp)});parent.append(box);return}
let ul=null;const flush=()=>{if(ul){parent.append(ul);ul=null}};
const lines=text.split(/\r?\n/);
lines.forEach((raw,idx)=>{const line=raw.trim();if(!line){flush();return}
if(/^[-•*]\s+/.test(line)){if(!ul)ul=document.createElement("ul");const li=document.createElement("li");const body=line.replace(/^[-•*]\s+/,"");
if(kind==="skills"){const ci=body.indexOf(":");if(ci>0&&ci<28){const b=document.createElement("strong");b.textContent=body.slice(0,ci+1)+" ";li.append(b);rText(li,body.slice(ci+1).trim());ul.append(li);return}}
rText(li,body);ul.append(li);return}
flush();
if(kind==="edu"&&line.includes("|")){const parts=line.split("|").map(s=>s.trim()).filter(Boolean);
const row=document.createElement("div");row.className="ritem-head";
const deg=document.createElement("span");deg.textContent=parts[0];row.append(deg);
const yr=parts.find(p=>/\b(19|20)\d{2}\b/.test(p));
if(yr){const meta=document.createElement("span");meta.className="ritem-meta";meta.textContent=yr;row.append(meta)}
parent.append(row);
const rest=parts.slice(1).filter(p=>p!==yr);
if(rest.length){const sub=document.createElement("div");sub.className="redu-sub";sub.textContent=rest.join(" | ");parent.append(sub)}
return}
if(kind==="proj"&&line.includes("|")){const sub=document.createElement("div");sub.className="rsub";rText(sub,line);parent.append(sub);return}
if(line.includes("|")){const parts=line.split("|").map(s=>s.trim()).filter(Boolean),row=document.createElement("div"),main=document.createElement("span"),meta=document.createElement("span");row.className="ritem-head";meta.className="ritem-meta";
if(parts.length>=3){main.textContent=parts[0]+" — "+parts[1];meta.textContent=parts.slice(2).join(" · ")}else{main.textContent=parts[0];meta.textContent=parts[1]||""}
row.append(main,meta);parent.append(row);return}
if((kind==="proj"||kind==="exp")&&line.length<55&&!/[.!?]$/.test(line)&&lines[idx+1]&&/^[-•*]\s+/.test(lines[idx+1].trim())){const sub=document.createElement("div");sub.className="rsub";sub.textContent=line;parent.append(sub);return}
const p=document.createElement("p");rText(p,line);parent.append(p)});flush()}
function addJoinRow(hd,cls,items){if(!items.length)return;const div=document.createElement("div");div.className=cls;
items.forEach((it,i)=>{if(i){const sp=document.createElement("span");sp.className="rsep";sp.textContent=" | ";div.append(sp)}
if(it.href){const a=document.createElement("a");a.href=it.href;if(!it.href.startsWith("mailto:")){a.target="_blank";a.rel="noopener noreferrer"}a.textContent=it.label;div.append(a)}
else{const s=document.createElement("span");s.textContent=it.label;div.append(s)}});hd.append(div)}
function resume(){const sh=$("rsheet");sh.innerHTML="";sh.dataset.tpl=rTpl;
const hd=document.createElement("div");hd.className="rh";
const h2=document.createElement("h2");h2.textContent=$("rName").value.trim()||"YOUR NAME";hd.append(h2);
const role=$("rRole").value.trim();if(role){const rp=document.createElement("div");rp.className="rrole";rp.textContent=role;hd.append(rp)}
const cItems=[];
if($("rCity").value.trim())cItems.push({label:$("rCity").value.trim()});
if($("rPhone").value.trim())cItems.push({label:$("rPhone").value.trim()});
if($("rEmail").value.trim()){const em=$("rEmail").value.trim();cItems.push({label:em,href:"mailto:"+em})}
addJoinRow(hd,"rcontact",cItems);
const lItems=[$("rPortfolio").value,$("rLinkedin").value,$("rGithub").value].map(v=>v.trim()).filter(Boolean).map(v=>({label:v,href:/^https?:\/\//i.test(v)?v:"https://"+v}));
addJoinRow(hd,"rlinks",lItems);
sh.append(hd);
const skillKind=rTpl==="modern"||rTpl==="split"?"tags":"skills";
const secs=[["Summary",$("rSummary").value,"text"],["Skills",$("rSkills").value,skillKind],["Projects",$("rProjects").value,"proj"],["Work Experience",$("rExperience").value,"exp"],["Education",$("rEducation").value,"edu"],["Achievements",$("rAchievements").value,"list"],["Certifications",$("rCerts").value,"list"],["Languages",$("rLang").value,"text"]];
if(rTpl==="split"){const body=document.createElement("div"),side=document.createElement("div"),main=document.createElement("div");body.className="rbody";side.className="rside";main.className="rmain";
[1,5,6,7].forEach(i=>rBlock(side,secs[i][0],secs[i][1],secs[i][2]));[0,2,3,4].forEach(i=>rBlock(main,secs[i][0],secs[i][1],secs[i][2]));
body.append(side,main);sh.append(body)}else{secs.forEach(s=>rBlock(sh,s[0],s[1],s[2]))}}
[...$("rtpl").children].forEach(b=>b.onclick=()=>{rTpl=b.dataset.t;[...$("rtpl").children].forEach(x=>x.classList.toggle("sel",x===b));resume()});
[...$("rpreset").children].forEach(b=>b.onclick=()=>loadRPreset(b.dataset.p));
RFIELDS.forEach(f=>$("r"+f).oninput=resume);
$("rreset").onclick=()=>loadRPreset(rCur);
$("rclear").onclick=()=>{RFIELDS.forEach(f=>$("r"+f).value="");resume();$("rName").focus()};
loadRPreset("mern");$("rprint").onclick=()=>window.print();$("rprint2").onclick=()=>window.print();
function sip(){const P=+$("sm").value,i=+$("sr").value/1200,y=+$("sy").value,n=y*12;if(!(P>0&&i>=0&&i<=.05&&Number.isInteger(n)&&n>0&&y<=50))return say("smsg","Enter an amount, a return from 0 to 60% and up to 50 years.",true);
const v=i?P*(Math.pow(1+i,n)-1)/i*(1+i):P*n;say("smsg",`Invested ${rs(Math.round(P*n))}, estimated returns ${rs(Math.round(v-P*n))}, total ${rs(Math.round(v))}.`)}
$("sm").oninput=$("sr").oninput=$("sy").oninput=sip;

$("tt").value="en";
$("tgo").onclick=()=>{const t=$("tx").value.trim();if(!t)return say("trm","Type some text first.",true);if($("ts").value===$("tt").value)return say("trm","Choose two different languages.",true);say("trm","Opening Google Translate…");window.open("https://translate.google.com/?"+new URLSearchParams({sl:$("ts").value,tl:$("tt").value,text:t,op:"translate"}),"_blank","noopener,noreferrer")};
$("tsw").onclick=()=>{if($("ts").value==="auto")return say("trm","Choose a source language before swapping.",true);[$("ts").value,$("tt").value]=[$("tt").value,$("ts").value]};

const MAXSEC=15,vv=$("vv");let vjob=0,vname="video";
function vclear(msg,bad){vjob++;vv.pause();URL.revokeObjectURL(vv.src);vv.removeAttribute("src");vv.load();vv.hidden=true;$("vshots").innerHTML="";$("vf").value="";$("vnow").disabled=$("vauto").disabled=true;say("vm",msg||"",bad)}
$("vf").onchange=e=>{const f=e.target.files[0];if(!f)return;vclear();if(f.size>200*1048576)return say("vm","Choose a video under 200 MB.",true);vname=f.name.replace(/\.\w+$/,"");vv.src=URL.createObjectURL(f);vv.hidden=false;say("vm","Loading video…")};
vv.onloadeddata=()=>{if(!(vv.duration<=MAXSEC+.5))return vclear(`Choose a video of ${MAXSEC} seconds or less.`,true);if(!vv.videoWidth)return vclear("No picture found in this file.",true);$("vnow").disabled=$("vauto").disabled=false;say("vm",`Ready: ${vv.duration.toFixed(1)} seconds.`)};
vv.onerror=()=>{if(vv.getAttribute("src"))vclear("This browser cannot play that video. Try an MP4 (H.264).",true)};
async function shot(me){const c=document.createElement("canvas"),t=vv.currentTime.toFixed(1);c.width=vv.videoWidth;c.height=vv.videoHeight;c.getContext("2d").drawImage(vv,0,0);const blob=await new Promise(r=>c.toBlob(r,"image/png"));if(me!==vjob||!blob)return;
const box=document.createElement("div"),img=new Image(),b=document.createElement("button");img.src=c.toDataURL("image/jpeg",.7);img.alt=`Frame at ${t} seconds`;b.textContent=`Download ${t}s`;b.onclick=()=>save(blob,`${vname}-${t}s.png`);box.append(img,b);$("vshots").append(box)}
function seek(t){return new Promise((ok,no)=>{if(Math.abs(vv.currentTime-t)<.01&&!vv.seeking)return ok();const end=()=>{clearTimeout(timer);ok()},timer=setTimeout(()=>{vv.removeEventListener("seeked",end);no()},5000);vv.addEventListener("seeked",end,{once:true});vv.currentTime=t})}
$("vnow").onclick=()=>{shot(vjob);say("vm","Screenshot added below.")};
$("vauto").onclick=async()=>{const me=++vjob,step=+$("vs").value;vv.pause();$("vshots").innerHTML="";$("vnow").disabled=$("vauto").disabled=true;say("vm","Capturing…");
try{for(let t=0;t<Math.min(vv.duration,MAXSEC)-.05;t+=step){await seek(t);if(me!==vjob)return;await shot(me)}if(me===vjob)say("vm",`${$("vshots").children.length} screenshots ready.`)}catch(e){if(me===vjob)say("vm","Capture stopped. Try capturing one frame at a time.",true)}
if(me===vjob)$("vnow").disabled=$("vauto").disabled=false};
$("vclear").onclick=()=>vclear();

$("cgo").onclick=async()=>{const f=$("cf1").files[0],type=$("ct").value;if(!f)return say("cmg","Choose an image first.",true);
try{const bmp=await createImageBitmap(f),c=document.createElement("canvas"),x=c.getContext("2d");c.width=bmp.width;c.height=bmp.height;if(type==="jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}x.drawImage(bmp,0,0);bmp.close();const b=await new Promise(r=>c.toBlob(r,"image/"+type,.92));if(!b)throw 0;save(b,f.name.replace(/\.\w+$/,"")+"."+(b.type.split("/")[1]));say("cmg","Download started.")}catch(e){say("cmg","This image could not be converted.",true)}};
document.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{const t=$("tc").value,c=b.dataset.c;$("tc").value=c==="up"?t.toUpperCase():c==="low"?t.toLowerCase():t.toLowerCase().replace(/(^|\s)(\S)/g,(m,a,l)=>a+l.toUpperCase())});
$("tcopy").onclick=()=>copy($("tc").value,"tm");

function night(on){document.body.classList.toggle("night",on);$("theme").textContent=on?"Light mode":"Dark mode";$("theme").setAttribute("aria-pressed",on)}
try{night(localStorage.getItem("tm-night")==="1")}catch(e){}
$("theme").onclick=()=>{const on=!document.body.classList.contains("night");night(on);try{localStorage.setItem("tm-night",on?"1":"0")}catch(e){}};

const rs=v=>"₹"+v.toLocaleString("en-IN",{maximumFractionDigits:2});
function gst(){const a=parseFloat($("ga").value),r=parseFloat($("gr").value);if(!(a>=0&&r>=0))return say("gmsg","Enter an amount and rate of 0 or more.",true);
const base=$("gm").value==="add"?a:a/(1+r/100),tax=base*r/100;say("gmsg",`Before GST ${rs(base)}, GST ${rs(tax)} (CGST ${rs(tax/2)} + SGST ${rs(tax/2)} within a state), total ${rs(base+tax)}.`)}
sip();$("ga").oninput=$("gr").oninput=$("gm").onchange=gst;gst();
function pct(){const a=parseFloat($("xa").value),b=parseFloat($("xb").value),m=$("xm").value;
const r=m==="of"?a*b/100:m==="is"?a/b*100:(b-a)/Math.abs(a)*100;
if(!Number.isFinite(r))return say("xmsg",Number.isNaN(a)||Number.isNaN(b)?"Enter both numbers.":"Cannot divide by zero.",true);
say("xmsg","Answer: "+Number(r.toFixed(4))+(m==="of"?"":"%"))}
$("xa").oninput=$("xb").oninput=$("xm").onchange=pct;pct();

let photo=null,job=0;
function clearPhoto(){job++;photo=null;$("rd").disabled=true;$("rp").hidden=true}
["rf","rw","rh","rk"].forEach(i=>$(i).oninput=clearPhoto);
$("rg").onclick=async()=>{clearPhoto();const me=job,f=$("rf").files[0],w=+$("rw").value,h=+$("rh").value,max=+$("rk").value*1024;
if(!f||!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>25*1048576)return say("rm","Choose a JPG, PNG or WebP under 25 MB.",true);
if(!(Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=4000&&h<=4000&&max>0))return say("rm","Use whole pixel sizes from 1 to 4000 and a KB limit above 0.",true);
try{const bmp=await createImageBitmap(f),c=document.createElement("canvas"),x=c.getContext("2d"),k=Math.max(w/bmp.width,h/bmp.height);c.width=w;c.height=h;x.fillStyle="#fff";x.fillRect(0,0,w,h);x.imageSmoothingQuality="high";x.drawImage(bmp,(w-bmp.width*k)/2,(h-bmp.height*k)/2,bmp.width*k,bmp.height*k);bmp.close();
let blob=null;for(let q=95;q>=10;q-=5){const b=await new Promise(r=>c.toBlob(r,"image/jpeg",q/100));if(b.size<=max){blob=b;break}}
if(me!==job)return;if(!blob)return say("rm","Cannot fit that KB limit. Use smaller pixel sizes or a higher limit.",true);
photo=blob;URL.revokeObjectURL($("rp").src);$("rp").src=URL.createObjectURL(blob);$("rp").hidden=false;$("rd").disabled=false;say("rm",`Ready: ${w} × ${h} px, ${kb(blob.size)}.`)}catch(e){say("rm","This image could not be read. Try another file.",true)}};
$("rd").onclick=()=>photo&&save(photo,"easywizzy-photo.jpg");

Object.keys(QT).forEach(t=>{const b=document.createElement("button");b.className="alt"+(t===qtype?" sel":"");b.textContent=t;b.onclick=()=>{qtype=t;[...$("qtypes").children].forEach(x=>x.classList.toggle("sel",x===b));$("ql").textContent=QT[t][0];$("qbl").textContent=QT[t][1]||"";$("qbw").hidden=!QT[t][1];$("qt").value=$("qb").value="";$("qt").placeholder=t==="URL"?"https://example.com":"";drawQR()};$("qtypes").append(b)});
[["Black","#000000"],["Navy","#14306b"],["Red","#9b1c1c"],["Purple","#5b21b6"],["Green","#14532d"]].forEach(p=>{const b=document.createElement("button");b.textContent=p[0];b.style.background=p[1];b.onclick=()=>{$("fg").value=p[1];$("bg").value="#ffffff";drawQR()};$("pre").append(b)});
$("qb").oninput=$("ec").onchange=drawQR;
$("qlogo").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const b=await createImageBitmap(f),c=document.createElement("canvas"),m=Math.min(b.width,b.height);c.width=c.height=300;c.getContext("2d").drawImage(b,(b.width-m)/2,(b.height-m)/2,m,m,0,0,300,300);b.close();logo=c;drawQR()}catch(err){say("qm","This image could not be read.",true)}};
$("qlx").onclick=()=>{logo=null;$("qlogo").value="";drawQR()};
$("qsvg").onclick=()=>{const n=matrix.getModuleCount();let d="";for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(matrix.isDark(r,c))d+=`M${c+4} ${r+4}h1v1h-1z`;save(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${$("qs").value}" height="${$("qs").value}" viewBox="0 0 ${n+8} ${n+8}"><rect width="100%" height="100%" fill="${$("bg").value}"/><path fill="${$("fg").value}" d="${d}"/>${logo?`<rect x="${(n+8)*.39}" y="${(n+8)*.39}" width="${(n+8)*.22}" height="${(n+8)*.22}" fill="#fff"/><image x="${(n+8)*.4}" y="${(n+8)*.4}" width="${(n+8)*.2}" height="${(n+8)*.2}" href="${logo.toDataURL()}"/>`:""}</svg>`],{type:"image/svg+xml"}),"easywizzy-qr.svg")};

$("wt").oninput=()=>{const t=$("wt").value,w=t.trim()?t.trim().split(/\s+/).length:0;say("wm",`${w} words, ${[...t].length} characters, about ${Math.ceil(w/200)} min read`)};
function pass(){const set="ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?",lim=2**32-2**32%set.length,a=new Uint32Array(1);let o="";while(o.length<+$("pl").value){crypto.getRandomValues(a);if(a[0]<lim)o+=set[a[0]%set.length]}$("po").value=o;$("plv").textContent=$("pl").value;say("pm","")}
$("pl").oninput=$("pg").onclick=pass;$("pc").onclick=()=>copy($("po").value,"pm");pass();
function emi(){const P=+$("ep").value,r=+$("er").value/1200,n=+$("en").value;if(!(P>0&&r>=0&&Number.isInteger(n)&&n>0&&n<=600))return say("em","Enter an amount, a rate of 0 or more and 1 to 600 months.",true);const m=r?P*r/(1-Math.pow(1+r,-n)):P/n,f=v=>"₹"+Math.round(v).toLocaleString("en-IN");say("em",`Monthly EMI ${f(m)}. Total ${f(m*n)}, interest ${f(m*n-P)}.`)}
$("ep").oninput=$("er").oninput=$("en").oninput=emi;emi();
$("ad").onchange=()=>{const v=$("ad").value,b=new Date(v+"T00:00"),t=new Date();t.setHours(0,0,0,0);if(!v||b>t)return say("am","Choose a date that is not in the future.",true);
const add=m=>{const d=new Date(b);d.setDate(1);d.setMonth(d.getMonth()+m);d.setDate(Math.min(b.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d};
let m=(t.getFullYear()-b.getFullYear())*12+t.getMonth()-b.getMonth();if(add(m)>t)m--;say("am",`${Math.floor(m/12)} years, ${m%12} months, ${Math.round((t-add(m))/864e5)} days`)};

function profitLoss(){const c=parseFloat($("plc").value),s=parseFloat($("pls").value),q=parseInt($("plq").value,10);
if(!(c>=0&&s>=0&&Number.isInteger(q)&&q>=1))return say("plm","Enter valid prices (0 or more) and quantity of 1 or more.",true);
const tc=c*q,ts=s*q,d=ts-tc,pct=tc>0?Math.abs(d)/tc*100:0,mar=ts>0?Math.abs(d)/ts*100:0;
if(d>0)say("plm",`Profit ${rs(d)} (${pct.toFixed(2)}% profit, ${mar.toFixed(2)}% margin). Total cost ${rs(tc)}, total sale ${rs(ts)}.`);
else if(d<0)say("plm",`Loss ${rs(-d)} (${pct.toFixed(2)}% loss). Total cost ${rs(tc)}, total sale ${rs(ts)}.`,true);
else say("plm",`No profit, no loss (break-even at ${rs(tc)}).`)}
["plc","pls","plq"].forEach(i=>$(i).oninput=profitLoss);profitLoss();

function timeCalc(){const m=$("tmd").value;$("tma1").hidden=m==="diff";$("tma2").hidden=m!=="diff";
const fmt=sec=>{const neg=sec<0;let s=Math.abs(Math.round(sec));const h=Math.floor(s/3600);s%=3600;const mn=Math.floor(s/60);s%=60;return `${neg?"-":""}${h} hrs ${mn} mins ${s} secs (total ${(Math.abs(sec)/3600).toFixed(2)} hrs / ${(Math.abs(sec)/60).toFixed(2)} mins)`};
if(m==="diff"){const a=$("tstart").value,b=$("tend").value;if(!a||!b)return say("tmsg","Choose both start and end times.",true);
const [ah,am]=a.split(":").map(Number),[bh,bm]=b.split(":").map(Number);let diff=(bh*60+bm)-(ah*60+am);if(diff<0)diff+=1440;
return say("tmsg",`Duration: ${Math.floor(diff/60)} hrs ${diff%60} mins (${diff} total minutes).`)}
const h1=+$("th1").value,m1=+$("tm1").value,s1=+$("ts1").value,h2=+$("th2").value,m2=+$("tm2").value,s2=+$("ts2").value;
if([h1,m1,s1,h2,m2,s2].some(v=>!Number.isFinite(v)||v<0))return say("tmsg","Enter valid non-negative numbers.",true);
const t1=h1*3600+m1*60+s1,t2=h2*3600+m2*60+s2;
say("tmsg","Result: "+fmt(m==="add"?t1+t2:t1-t2))}
["tmd","th1","tm1","ts1","th2","tm2","ts2","tstart","tend"].forEach(i=>$(i).oninput=$(i).onchange=timeCalc);timeCalc();

function bmiCalc(){const ft=$("bmu").value==="ft";$("bmcmw").hidden=ft;$("bmftw").hidden=!ft;
const w=parseFloat($("bmwm").value),hcm=ft?(parseFloat($("bmft").value)*12+parseFloat($("bmin").value))*2.54:parseFloat($("bmcm").value);
if(!(w>0&&hcm>=30&&hcm<=300))return say("bmsg","Enter a valid weight and height.",true);
const hm=hcm/100,bmi=w/(hm*hm),cat=bmi<18.5?"Underweight":bmi<25?"Normal weight":bmi<30?"Overweight":"Obese";
const lo=(18.5*hm*hm).toFixed(1),hi=(24.9*hm*hm).toFixed(1);
say("bmsg",`BMI: ${bmi.toFixed(1)} (${cat}). Healthy weight for your height: ${lo} – ${hi} kg.`,bmi<18.5||bmi>=25)}
["bmu","bmwm","bmcm","bmft","bmin"].forEach(i=>$(i).oninput=$(i).onchange=bmiCalc);bmiCalc();

let lastRn="",rnTimer=null;
function showDice(vals,spin){const box=$("rndice");box.innerHTML="";
vals.slice(0,6).forEach((v,idx)=>{const b=document.createElement("button");b.type="button";b.className="rdie"+(spin?" roll":"");
b.style.animationDelay=(idx*45)+"ms";b.setAttribute("aria-label","Roll dice again");b.textContent=v;b.onclick=()=>randNum(true);box.append(b)});
if(vals.length>6){const s=document.createElement("span");s.className="rnhint";s.style.width="100%";s.textContent=`Showing first 6 of ${vals.length} numbers below`;box.append(s)}}
function randNum(spin){clearTimeout(rnTimer);const min=Math.ceil(+$("rnmin").value),max=Math.floor(+$("rnmax").value),qty=parseInt($("rnqty").value,10),uniq=$("rnuniq").value==="1";
if(!(Number.isFinite(min)&&Number.isFinite(max)&&min<=max))return say("rnmsg","Minimum must be less than or equal to maximum.",true);
const span=max-min+1;if(!(Number.isInteger(qty)&&qty>=1&&qty<=100))return say("rnmsg","Choose between 1 and 100 numbers.",true);
if(uniq&&qty>span)return say("rnmsg",`Only ${span} unique numbers exist between ${min} and ${max}.`,true);
if(span>0xffffffff)return say("rnmsg","Range is too large.",true);
const pick=()=>{const lim=2**32-2**32%span,a=new Uint32Array(1);while(true){crypto.getRandomValues(a);if(a[0]<lim)return min+(a[0]%span)}};
const out=[],used=new Set();while(out.length<qty){const v=pick();if(uniq){if(used.has(v))continue;used.add(v)}out.push(v)}
lastRn=out.join(", ");
if(spin){const fake=out.slice(0,6).map(()=>pick());showDice(fake,true);
rnTimer=setTimeout(()=>{[...$("rndice").querySelectorAll(".rdie")].forEach((d,i)=>d.textContent=out[i]);say("rnmsg","Rolled: "+lastRn)},220)}
else{showDice(out,false);say("rnmsg","Result: "+lastRn)}}
[...$("rnpre").children].forEach(b=>b.onclick=()=>{$("rnmin").value=b.dataset.min;$("rnmax").value=b.dataset.max;[...$("rnpre").children].forEach(x=>x.classList.toggle("sel",x===b));randNum(true)});
$("rngo").onclick=()=>randNum(true);$("rncopy").onclick=()=>copy(lastRn,"rnmsg");randNum(false);

document.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{const a=b.dataset.u,t=$("urin").value;
if(a==="clear"){$("urin").value=$("urout").value="";return say("urmsg","Cleared.")}
if(a==="copy")return copy($("urout").value,"urmsg");
try{if(a==="enc")$("urout").value=encodeURIComponent(t);
else if(a==="dec")$("urout").value=decodeURIComponent(t);
else if(a==="fenc")$("urout").value=encodeURI(t);
else $("urout").value=decodeURI(t);
say("urmsg","Done.")}catch(e){say("urmsg","Invalid encoded URL text.",true)}});

let rvMode="chars";
const seg=s=>typeof Intl!=="undefined"&&Intl.Segmenter?[...new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(s)].map(x=>x.segment):[...s];
function runRev(){const t=$("rvin").value;if(!t){$("rvout").value="";return say("rvmsg","")}
let o=t;if(rvMode==="chars")o=seg(t).reverse().join("");
else if(rvMode==="words")o=t.split(/(\s+)/).reverse().join("");
else if(rvMode==="lines")o=t.split(/\r?\n/).reverse().join("\n");
else o=t.replace(/\S+/g,w=>seg(w).reverse().join(""));
$("rvout").value=o;say("rvmsg",`${seg(t).length} characters reversed.`)}
document.querySelectorAll("[data-rv]").forEach(b=>b.onclick=()=>{const a=b.dataset.rv;
if(a==="clear"){$("rvin").value=$("rvout").value="";return say("rvmsg","Cleared.")}
if(a==="copy")return copy($("rvout").value,"rvmsg");
rvMode=a;document.querySelectorAll("[data-rv]").forEach(x=>{if(!["copy","clear"].includes(x.dataset.rv))x.classList.toggle("alt",x!==b)});runRev()});
$("rvin").oninput=runRev;
