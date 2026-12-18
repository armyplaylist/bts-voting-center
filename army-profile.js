import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const SUPABASE_URL = "https://kerhrpdrmxkffelufgbh.supabase.co";
const SUPABASE_KEY = "sb_publishable_YcuXmeEyELRoHV8AFdwi2A_AYfDDPKC";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (id) => document.getElementById(id);
// Agrupa automáticamente los corazones en miles: 17168 → 17,168.
const formatCertificateCount=value=>{const digits=String(value??"").replace(/\D/g,"");return digits?digits.replace(/\B(?=(\d{3})+(?!\d))/g,","):"";};
const certificateCountInput=document.getElementById("armyVotedHeartsInput");
if(certificateCountInput){certificateCountInput.addEventListener("input",()=>{const input=certificateCountInput,start=input.selectionStart??input.value.length,before=input.value.slice(0,start).replace(/\D/g,"").length;input.value=formatCertificateCount(input.value);let pos=0,count=0;while(pos<input.value.length&&count<before){if(/\d/.test(input.value[pos]))count++;pos++;}input.setSelectionRange(pos,pos);});}
const authBox=$("armyAuth"), dashboard=$("armyDashboard"), authForm=$("armyAuthForm");
let currentUser=null, currentUsername="", approvedForToday=false, approvedCertificateHash=null, approvedCertificateDate=null, approvedVotedHearts=null, approvedVoterName=null, approvedTargetMember=null, tesseractWorker=null, resendLogId=null, resendVoterName=null, certificateOcrRunActive=false, approvedMnetCertificate=null, mnetCountryTotals=[], mnetStorageReady=true;
const armyCountries=[["AF","Afganistán"],["AL","Albania"],["DZ","Argelia"],["AD","Andorra"],["AO","Angola"],["AG","Antigua y Barbuda"],["AR","Argentina"],["AM","Armenia"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaiyán"],["BS","Bahamas"],["BH","Baréin"],["BD","Bangladés"],["BB","Barbados"],["BY","Bielorrusia"],["BE","Bélgica"],["BZ","Belice"],["BJ","Benín"],["BT","Bután"],["BO","Bolivia"],["BA","Bosnia y Herzegovina"],["BW","Botsuana"],["BR","Brasil"],["BN","Brunéi"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Camboya"],["CM","Camerún"],["CA","Canadá"],["CF","República Centroafricana"],["TD","Chad"],["CL","Chile"],["CN","China"],["CO","Colombia"],["KM","Comoras"],["CG","Congo"],["CD","República Democrática del Congo"],["CR","Costa Rica"],["CI","Costa de Marfil"],["HR","Croacia"],["CU","Cuba"],["CY","Chipre"],["CZ","Chequia"],["DK","Dinamarca"],["DJ","Yibuti"],["DM","Dominica"],["DO","República Dominicana"],["EC","Ecuador"],["EG","Egipto"],["SV","El Salvador"],["GQ","Guinea Ecuatorial"],["ER","Eritrea"],["EE","Estonia"],["SZ","Esuatini"],["ET","Etiopía"],["FJ","Fiyi"],["FI","Finlandia"],["FR","Francia"],["GA","Gabón"],["GM","Gambia"],["GE","Georgia"],["DE","Alemania"],["GH","Ghana"],["GR","Grecia"],["GD","Granada"],["GT","Guatemala"],["GN","Guinea"],["GW","Guinea-Bisáu"],["GY","Guyana"],["HT","Haití"],["HN","Honduras"],["HU","Hungría"],["IS","Islandia"],["IN","India"],["ID","Indonesia"],["IR","Irán"],["IQ","Irak"],["IE","Irlanda"],["IL","Israel"],["IT","Italia"],["JM","Jamaica"],["JP","Japón"],["JO","Jordania"],["KZ","Kazajistán"],["KE","Kenia"],["KI","Kiribati"],["KP","Corea del Norte"],["KR","Corea del Sur"],["KW","Kuwait"],["KG","Kirguistán"],["LA","Laos"],["LV","Letonia"],["LB","Líbano"],["LS","Lesoto"],["LR","Liberia"],["LY","Libia"],["LI","Liechtenstein"],["LT","Lituania"],["LU","Luxemburgo"],["MG","Madagascar"],["MW","Malaui"],["MY","Malasia"],["MV","Maldivas"],["ML","Malí"],["MT","Malta"],["MH","Islas Marshall"],["MR","Mauritania"],["MU","Mauricio"],["MX","México"],["FM","Micronesia"],["MD","Moldavia"],["MC","Mónaco"],["MN","Mongolia"],["ME","Montenegro"],["MA","Marruecos"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Países Bajos"],["NZ","Nueva Zelanda"],["NI","Nicaragua"],["NE","Níger"],["NG","Nigeria"],["MK","Macedonia del Norte"],["NO","Noruega"],["OM","Omán"],["PK","Pakistán"],["PW","Palaos"],["PA","Panamá"],["PG","Papúa Nueva Guinea"],["PY","Paraguay"],["PE","Perú"],["PH","Filipinas"],["PL","Polonia"],["PT","Portugal"],["QA","Catar"],["RO","Rumanía"],["RU","Rusia"],["RW","Ruanda"],["KN","San Cristóbal y Nieves"],["LC","Santa Lucía"],["VC","San Vicente y las Granadinas"],["WS","Samoa"],["SM","San Marino"],["ST","Santo Tomé y Príncipe"],["SA","Arabia Saudita"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leona"],["SG","Singapur"],["SK","Eslovaquia"],["SI","Eslovenia"],["SB","Islas Salomón"],["SO","Somalia"],["ZA","Sudáfrica"],["SS","Sudán del Sur"],["ES","España"],["LK","Sri Lanka"],["SD","Sudán"],["SR","Surinam"],["SE","Suecia"],["CH","Suiza"],["SY","Siria"],["TW","Taiwán"],["TJ","Tayikistán"],["TZ","Tanzania"],["TH","Tailandia"],["TL","Timor Oriental"],["TG","Togo"],["TO","Tonga"],["TT","Trinidad y Tobago"],["TN","Túnez"],["TR","Turquía"],["TM","Turkmenistán"],["TV","Tuvalu"],["UG","Uganda"],["UA","Ucrania"],["AE","Emiratos Árabes Unidos"],["GB","Reino Unido"],["US","Estados Unidos"],["UY","Uruguay"],["UZ","Uzbekistán"],["VU","Vanuatu"],["VA","Ciudad del Vaticano"],["VE","Venezuela"],["VN","Vietnam"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabue"],["XK","Kosovo"]];
const usernameEmail = (name) => "army_"+name.trim().toLowerCase()+"@accounts.invalid";
function kstDate(){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const part=type=>parts.find(x=>x.type===type)?.value||"";return part("year")+"-"+part("month")+"-"+part("day");}
function prettyKstDate(date){return new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",day:"numeric",month:"long",year:"numeric"}).format(new Date(date+"T12:00:00+09:00"));}
function message(id,text,type=""){const el=$(id);el.textContent=text;el.className=((el.id==="armyVerifyStatus"||el.id==="armyMnetVerifyStatus")?"army-verify-status":"army-message")+(type?" "+type:"");}
function setAuthMode(loading){$("armyLoginButton").disabled=loading;$("armySignupButton").disabled=loading;}

const MNET_CATEGORIES=[
 {id:"global_popular_artist",label:"GLOBAL POPULAR ARTIST",rankingId:"armyMnetRankingGlobal"},
 {id:"hanteo_top_10",label:"HANTEO TOP 10",rankingId:"armyMnetRankingTop10"},
 {id:"forbes_korea_best_kpop_artist",label:"Forbes Korea Best K-POP Artist",rankingId:"armyMnetRankingForbes"}
];
const mnetCategoryLabel=id=>MNET_CATEGORIES.find(category=>category.id===id)?.label||id||"Mnet Plus";
const isMnetStorageMissing=error=>{
 const text=[error?.code,error?.message,error?.details,error?.hint].join(" ").toLowerCase();
 return error?.code==="42P01"||error?.code==="PGRST202"||error?.code==="PGRST205"||text.includes("army_mnet_plus_certificates")||text.includes("get_mnet_plus_")||text.includes("schema cache");
};
const stopCertificateOcrWorker=worker=>{
 if(tesseractWorker===worker)tesseractWorker=null;
 try{Promise.race([Promise.resolve(worker?.terminate?.()),new Promise(resolve=>setTimeout(resolve,1200))]).catch(()=>{});}catch(_){}
};
async function ensureCertificateOcrWorker(){
 if(tesseractWorker)return tesseractWorker;
 let importTimer;
 const mod=await Promise.race([
  import("https://cdn.jsdelivr.net/npm/tesseract.js@7/+esm"),
  new Promise((_,reject)=>{importTimer=setTimeout(()=>reject(new Error("No se pudo cargar el motor OCR desde la conexión. Comprueba internet y vuelve a intentarlo.")),15000);})
 ]).finally(()=>clearTimeout(importTimer));
 const createWorker=mod.createWorker||mod.default?.createWorker;
 if(typeof createWorker!=="function")throw new Error("No se pudo cargar el lector OCR. Recarga la página e inténtalo de nuevo.");
 let initTimer,initTimedOut=false;
 try{
  const workerPromise=createWorker("eng",1).then(async worker=>{
   if(initTimedOut){try{Promise.resolve(worker.terminate()).catch(()=>{});}catch(_){}return null;}
   return worker;
  });
  tesseractWorker=await Promise.race([
   workerPromise,
   new Promise((_,reject)=>{initTimer=setTimeout(()=>{initTimedOut=true;reject(new Error("La lectura tardó demasiado en comenzar. Comprueba tu conexión y vuelve a intentarlo."));},20000);})
  ]);
  if(!tesseractWorker)throw new Error("El motor OCR se reinició. Vuelve a seleccionar el certificado.");
 }finally{clearTimeout(initTimer);}
 return tesseractWorker;
}
async function recognizeCertificateImage(image,timeoutMs=30000){
 const worker=await ensureCertificateOcrWorker();
 let timer;
 try{
  return await Promise.race([
   worker.recognize(image,{},{blocks:true}),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("El reconocimiento OCR está tardando más de lo esperado. Vuelve a intentarlo con la imagen completa y nítida.")),timeoutMs);})
  ]);
 }catch(error){
  stopCertificateOcrWorker(worker);
  throw error;
 }finally{clearTimeout(timer);}
}
async function setCertificateOcrMode(psm,whitelist=""){
 const worker=await ensureCertificateOcrWorker();
 let timer;
 try{
  await Promise.race([
   worker.setParameters({tessedit_pageseg_mode:String(psm),tessedit_char_whitelist:whitelist}),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("La preparación de la lectura tardó demasiado. Vuelve a intentarlo con la imagen completa y nítida.")),15000);})
  ]);
 }catch(error){
  stopCertificateOcrWorker(worker);
  throw error;
 }finally{clearTimeout(timer);}
}

const RECOVERY_ADMIN_ID = "31c9e76f-a950-441a-b094-dd194a3be530";
function recoveryMessage(node, text, ok=false){node.textContent=text;node.style.color=ok?"#28734b":"#a52c43";}
function initPasswordRecoveryUI(){
 const actions=authForm.querySelector(".army-actions");
 if(!actions || $("armyForgotPasswordButton")) return;
 const forgot=document.createElement("button");
 forgot.type="button";forgot.id="armyForgotPasswordButton";forgot.className="btn secondary";
 forgot.textContent="¿Olvidaste tu contraseña?";
 actions.append(forgot);

 const section=document.createElement("section");
 section.id="armyPasswordRecoveryBox";section.className="army-panel";
 section.hidden=true;
 section.style.cssText="margin-top:14px;padding:16px;border:1px solid #e6dfea;background:#fff;border-radius:8px";
 const heading=document.createElement("h3");heading.textContent="Recuperar contraseña";
 const description=document.createElement("p");description.textContent="Escribe tu usuario, el código de 8 dígitos que te proporcionó la administradora y una contraseña nueva.";
 const form=document.createElement("form");form.id="armyPasswordRecoveryForm";form.className="army-form";
 const makeField=(labelText,id,type,placeholder)=>{const label=document.createElement("label");label.textContent=labelText;const input=document.createElement("input");input.id=id;input.type=type;input.required=true;input.placeholder=placeholder;input.autocomplete=type==="password"?"new-password":"off";if(type==="password")input.minLength=8;label.append(input);form.append(label);return input;};
 makeField("Nombre de usuario","armyRecoveryUsername","text","Tu usuario de BTS VOTING CENTER");
 const codeInput=makeField("Código de recuperación","armyRecoveryCode","text","8 dígitos");codeInput.inputMode="numeric";codeInput.maxLength=8;codeInput.pattern="[0-9]{8}";
 makeField("Nueva contraseña","armyRecoveryNewPassword","password","Mínimo 8 caracteres");
 const submit=document.createElement("button");submit.type="submit";submit.className="btn";submit.textContent="Restablecer contraseña";form.append(submit);
 const cancel=document.createElement("button");cancel.type="button";cancel.className="btn secondary";cancel.textContent="Cancelar";cancel.style.marginLeft="8px";
 const status=document.createElement("p");status.className="army-message";status.setAttribute("role","status");status.setAttribute("aria-live","polite");
 section.append(heading,description,form,cancel,status);
 authBox.append(section);
 forgot.addEventListener("click",()=>{section.hidden=false;form.reset();status.textContent="";});
 cancel.addEventListener("click",()=>{section.hidden=true;});
 form.addEventListener("submit",async event=>{
  event.preventDefault();submit.disabled=true;status.textContent="Verificando código…";
  try{
   const {data,error}=await supabase.functions.invoke("army-password-recovery",{body:{
    action:"redeem",username:$("armyRecoveryUsername").value.trim(),
    code:$("armyRecoveryCode").value.trim(),password:$("armyRecoveryNewPassword").value
   }});
   if(error)throw new Error(data?.error||error.message||"No se pudo restablecer la contraseña.");
   if(!data?.ok)throw new Error(data?.error||"No se pudo restablecer la contraseña.");
   recoveryMessage(status,"Contraseña actualizada. Ya puedes iniciar sesión con tu nueva contraseña.",true);
   form.reset();
  }catch(error){recoveryMessage(status,error.message||"No se pudo restablecer la contraseña.");}
  finally{submit.disabled=false;}
 });
}
function renderPasswordRecoveryAdmin(){
 if(!currentUser || currentUser.id!==RECOVERY_ADMIN_ID || $("armyRecoveryAdminPanel"))return;
 const panel=document.createElement("section");panel.id="armyRecoveryAdminPanel";panel.className="army-panel";
 panel.style.cssText="margin:16px 0;padding:18px;border:1px solid #d9c9eb;background:#fbf8ff;border-radius:10px";
 const heading=document.createElement("h3");heading.textContent="Administración · Recuperar cuentas";
 const note=document.createElement("p");note.textContent="Genera un código solo después de verificar que la persona es propietaria de la cuenta. El código vence en 30 minutos y solo se puede usar una vez.";
 const label=document.createElement("label");label.textContent="Usuario que necesita recuperar su contraseña";
 const input=document.createElement("input");input.id="armyRecoveryTargetUsername";input.type="text";input.required=true;input.minLength=3;input.maxLength=20;input.placeholder="Nombre de usuario";input.style.cssText="display:block;width:100%;padding:11px;margin-top:7px;border:1px solid #d9c8ef;border-radius:5px";
 label.append(input);
 const button=document.createElement("button");button.type="button";button.className="btn";button.textContent="Generar código";
 const output=document.createElement("p");output.id="armyRecoveryAdminStatus";output.className="army-message";output.setAttribute("role","status");
 const codeDisplay=document.createElement("p");codeDisplay.id="armyRecoveryGeneratedCode";codeDisplay.style.cssText="font-size:1.4rem;font-weight:900;letter-spacing:.16em;word-break:break-word";
 const copy=document.createElement("button");copy.type="button";copy.className="btn secondary";copy.textContent="Copiar código";copy.hidden=true;
 panel.append(heading,note,label,button,output,codeDisplay,copy);
 dashboard.insertBefore(panel,dashboard.firstChild);
 button.addEventListener("click",async()=>{
  const username=input.value.trim();if(!username){recoveryMessage(output,"Escribe el nombre de usuario.");return;}
  button.disabled=true;codeDisplay.textContent="";copy.hidden=true;output.textContent="Generando código…";
  try{
   const {data,error}=await supabase.functions.invoke("army-password-recovery",{body:{action:"generate",username}});
   if(error)throw new Error(data?.error||error.message||"No se pudo generar el código.");
   if(!data?.ok||!data?.code)throw new Error(data?.error||"No se pudo generar el código.");
   codeDisplay.textContent=data.code;
   recoveryMessage(output,"Código para @"+data.username+". Vence en 30 minutos; compártelo directamente con esa persona.",true);
   copy.hidden=false;
  }catch(error){recoveryMessage(output,error.message||"No se pudo generar el código.");}
  finally{button.disabled=false;}
 });
 copy.addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(codeDisplay.textContent);copy.textContent="¡Copiado!";}
  catch(_){recoveryMessage(output,"No se pudo copiar automáticamente. Puedes seleccionar el código y copiarlo.");}
 });
}
initPasswordRecoveryUI();

function fillCountryOptions(){
 const select=$("armyCountrySelect");
 if(select.options.length>1)return;
 for(const [code,name] of armyCountries){const option=document.createElement("option");option.value=code;option.textContent=name;select.append(option);}
}
async function loadCountryMap(){
 const today=kstDate();
 const {data:countryTotals,error:countryTotalsError}=await supabase.rpc("get_army_daily_country_ranking");
 if(countryTotalsError)throw new Error("No se pudo cargar el ranking global por países. Intenta recargar la página.");
 const votesByCountry=new Map(),usersByCountry=new Map();
 for(const row of countryTotals||[]){
  if(!row.country_code)continue;
  votesByCountry.set(row.country_code,Number(row.total_votes||0));
  usersByCountry.set(row.country_code,{size:Number(row.participant_count||0)});
 }
 const {data:myVoteLogs,error:myVoteLogsError}=await supabase.from("army_heart_daily_logs").select("voted_hearts,target_member").eq("user_id",currentUser.id).eq("log_date",today).limit(500);
 if(myVoteLogsError)throw new Error("No se pudo comprobar tu progreso personal para desbloquear el ranking.");
 const myVotes=(myVoteLogs||[]).filter(x=>!x.target_member||x.target_member==="BTS").reduce((sum,x)=>sum+Number(x.voted_hearts||0),0);
 const unlocked=myVotes>=20000;
 $("armyMapUnlocked").hidden=false;
 const countryCodes=new Set([...votesByCountry.keys(),...usersByCountry.keys()]);
 const ranking=[...countryCodes].map(code=>({code,votes:votesByCountry.get(code)||0,users:usersByCountry.get(code)?.size||0,country:armyCountries.find(x=>x[0]===code)?.[1]||code})).sort((a,b)=>b.votes-a.votes||b.users-a.users||a.country.localeCompare(b.country));
 const rankingEl=$("armyCountryRanking");rankingEl.innerHTML="";
 if(!ranking.length){const li=document.createElement("li");li.textContent="Aún no hay votos registrados por país en el día actual (KST).";rankingEl.append(li);}
 ranking.forEach((item,index)=>{
  const li=document.createElement("li");
  const country=document.createElement("span");
  country.className="army-country-name";
  country.textContent="#"+(index+1)+" "+String.fromCodePoint(...item.code.toUpperCase().split("").map(char=>127397+char.charCodeAt(0)))+" "+item.country;
  const details=document.createElement("small");
  details.className="army-country-users";
  details.textContent=(unlocked?item.votes.toLocaleString("es-MX")+" votos · ":"")+item.users.toLocaleString("es-MX")+" usuarios";
  li.append(country,details);
  rankingEl.append(li);
 });
 document.querySelectorAll(".army-vote-privacy-note").forEach(note=>note.remove());
 const visibilityNote=document.createElement("p");
 visibilityNote.className="army-vote-privacy-note";
 visibilityNote.textContent=unlocked?"Ranking diario ordenado por los votos registrados desde el último reinicio de CHOEAEDOL (00:00 KST).":"El ranking muestra los votos del día actual (KST). El número exacto de votos se desbloquea cuando alcances 20,000 votos en tu cuenta durante este mismo día.";
 rankingEl.after(visibilityNote);
 await renderArmyGlobe(ranking);
}
function createArmyGlobeRenderer(containerId,statusId,defaultHeight,showCounts=false){
 let instance=null,ready=false;
 return async ranking=>{
  const rankingCodes=new Set(ranking.map(item=>item.code));
  const rankingByCode=new Map(ranking.map(item=>[item.code,item]));
  const container=$(containerId),status=$(statusId);
  if(!container)return;
  const capColor=feature=>{
   const code=feature.properties?.ISO_A2||feature.properties?.iso_a2;
   return rankingCodes.has(code)?"rgba(174,132,218,0.72)":"rgba(91,78,110,0.35)";
  };
  const label=feature=>{
   const code=feature.properties?.ISO_A2||feature.properties?.iso_a2;
   const row=rankingByCode.get(code);
   if(!row)return feature.properties?.ADMIN||"";
   return showCounts?row.country+": "+Number(row.votes||0).toLocaleString("es-MX")+" certificados · "+Number(row.users||0).toLocaleString("es-MX")+" ARMY":row.country;
  };
  if(!ready){
   try{
    if(status)status.textContent=showCounts?"Cargando globo de Mnet Plus…":"Cargando mapa 3D…";
    const [globeModule,worldResponse]=await Promise.all([
     import("https://esm.sh/globe.gl@2.45.0"),
     fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson")
    ]);
    if(!worldResponse.ok)throw new Error("No se pudo cargar la cartografía mundial.");
    const world=await worldResponse.json();
    const GlobeFactory=globeModule.default||globeModule;
    instance=GlobeFactory()(container)
     .backgroundColor("#100d19")
     .showAtmosphere(true).atmosphereColor("#9c7ac0").atmosphereAltitude(0.18)
     .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg")
     .polygonsData(world.features||[])
     .polygonAltitude(0.008)
     .polygonCapColor(capColor)
     .polygonSideColor(()=>"rgba(80,65,100,0.18)")
     .polygonStrokeColor(()=>"rgba(205,185,225,0.45)")
     .polygonLabel(label)
     .width(Math.max(280,container.clientWidth)).height(container.clientHeight||defaultHeight);
    ready=true;
    if(status)status.textContent=showCounts?"Globo mundial de Mnet Plus listo. Toca un país para ver sus certificados.":"Mapa mundial desbloqueado. Los países con participación aparecen resaltados.";
    setTimeout(()=>{if(instance)instance.width(Math.max(280,container.clientWidth)).height(container.clientHeight||defaultHeight);},120);
   }catch(error){
    if(status)status.textContent=showCounts?"No se pudo cargar el globo de Mnet Plus en este momento. Los totales por país siguen disponibles.":"No se pudo cargar la vista 3D en este momento. El ranking por país sigue disponible.";
   }
  }else if(instance){
   instance.polygonCapColor(capColor).polygonLabel(label).width(Math.max(280,container.clientWidth)).height(container.clientHeight||defaultHeight);
  }
 };
}
const renderArmyGlobe=createArmyGlobeRenderer("armyGlobe","armyGlobeStatus",390,false);
const renderMnetGlobe=createArmyGlobeRenderer("armyMnetGlobe","armyMnetGlobeStatus",280,true);

function renderMnetRankings(rows,unavailable=false){
 for(const category of MNET_CATEGORIES){
  const list=$(category.rankingId);if(!list)continue;
  list.innerHTML="";
  const categoryRows=(rows||[]).filter(row=>row.category===category.id).slice(0,5);
  if(!categoryRows.length){
   const li=document.createElement("li");li.className="army-muted";
   li.textContent=unavailable?"Aún no está activado.":"Aún no hay registros.";
   list.append(li);continue;
  }
  categoryRows.forEach((row,index)=>{
   const li=document.createElement("li");
   const name=document.createElement("span");name.className="army-mnet-ranking-name";
   name.textContent="#"+(index+1)+" "+(row.country_code?armyFlag(row.country_code)+" ":"")+"@"+(row.username||"ARMY");
   const count=document.createElement("span");count.className="army-mnet-ranking-count";
   count.textContent=Number(row.certificate_count||0).toLocaleString("es-MX")+" cert.";
   li.append(name,count);list.append(li);
  });
 }
}
function renderMnetHistory(rows,unavailable=false){
 const list=$("armyMnetHistory");if(!list)return;
 list.innerHTML="";
 if(!rows?.length){
  list.innerHTML='<p class="army-muted">'+(unavailable?"El registro de Mnet Plus aún no está activado en la base de datos.":"Aún no has registrado certificados de Mnet Plus.")+"</p>";
  return;
 }
 for(const row of rows){
  const item=document.createElement("div");item.className="army-history-item";
  const left=document.createElement("span");
  left.textContent=mnetCategoryLabel(row.category)+" · "+prettyKstDate(row.log_date)+" · No. "+row.certificate_number;
  const right=document.createElement("strong");right.textContent=row.country_code?armyFlag(row.country_code):"";
  item.append(left,right);
  const actions=document.createElement("div");actions.className="army-history-actions";
  const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";
  remove.addEventListener("click",async()=>{
   if(!window.confirm("¿Eliminar este certificado de Mnet Plus? Los rankings y el globo se recalcularán sin este registro."))return;
   remove.disabled=true;remove.textContent="Eliminando…";
   try{
    const {data:deleted,error}=await supabase.from("army_mnet_plus_certificates").delete().eq("id",row.id).eq("user_id",currentUser.id).select("id");
    if(error)throw error;
    if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza la página e inténtalo de nuevo.");
    await loadMnetPlus();
   }catch(error){
    remove.disabled=false;remove.textContent="Eliminar certificado";
    window.alert(isMnetStorageMissing(error)?"El registro de Mnet Plus aún no está activado en la base de datos.":(error.message||"No se pudo eliminar el certificado."));
   }
  });
  actions.append(remove);item.append(actions);list.append(item);
 }
}
async function renderMnetCountryTotals(){
 const selected=$("armyMnetGlobeCategory")?.value||"all";
 const rows=(mnetCountryTotals||[]).filter(row=>row.category===selected&&row.country_code);
 const ranking=rows.map(row=>({
  code:row.country_code,
  country:armyCountries.find(country=>country[0]===row.country_code)?.[1]||row.country_code,
  votes:Number(row.certificate_count||0),
  users:Number(row.participant_count||0)
 })).sort((a,b)=>b.votes-a.votes||b.users-a.users||a.country.localeCompare(b.country));
 const list=$("armyMnetCountryTotals");
 if(list){
  list.innerHTML="";
  if(!ranking.length){
   const li=document.createElement("li");li.className="army-muted";
   li.textContent=mnetStorageReady?"Aún no hay registros por país en esta categoría.":"El registro de Mnet Plus aún no está activado en la base de datos.";
   list.append(li);
  }else{
   ranking.slice(0,5).forEach((item,index)=>{
    const li=document.createElement("li");
    const country=document.createElement("span");country.className="army-country-name";
    country.textContent="#"+(index+1)+" "+armyFlag(item.code)+" "+item.country;
    const details=document.createElement("small");details.className="army-country-users";
    details.textContent=item.votes.toLocaleString("es-MX")+" certificados · "+item.users.toLocaleString("es-MX")+" ARMY";
    li.append(country,details);list.append(li);
   });
  }
 }
 await renderMnetGlobe(ranking);
 if(!mnetStorageReady){
  const status=$("armyMnetGlobeStatus");
  if(status)status.textContent="El registro de Mnet Plus aún no está activado en la base de datos; el globo se llenará cuando se active.";
 }
 return ranking;
}
async function loadMnetPlus(){
 if(!currentUser)return;
 const [rankingsResult,totalsResult,historyResult]=await Promise.allSettled([
  supabase.rpc("get_mnet_plus_category_rankings"),
  supabase.rpc("get_mnet_plus_country_category_totals"),
  supabase.from("army_mnet_plus_certificates").select("id,category,certificate_number,country_code,log_date,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
 ]);
 const errors=[rankingsResult,totalsResult,historyResult].flatMap(result=>{
  if(result.status==="rejected")return [result.reason];
  return result.value?.error?[result.value.error]:[];
 });
 mnetStorageReady=!errors.some(isMnetStorageMissing);
 if(errors.length&&mnetStorageReady)console.warn("No se pudo cargar todo Mnet Plus:",errors);
 renderMnetRankings(rankingsResult.status==="fulfilled"&&!rankingsResult.value.error?rankingsResult.value.data||[]:[],!mnetStorageReady);
 renderMnetHistory(historyResult.status==="fulfilled"&&!historyResult.value.error?historyResult.value.data||[]:[],!mnetStorageReady);
 mnetCountryTotals=totalsResult.status==="fulfilled"&&!totalsResult.value.error?totalsResult.value.data||[]:[];
 await renderMnetCountryTotals();
}
$("armyEditProfileToggle").addEventListener("click",()=>{
 const form=$("armyEditProfileForm"),open=form.hidden;
 if(open){friendsPanel.hidden=true;$("armyFriendsToggle").setAttribute("aria-expanded","false");$("armyHistoryPanel").hidden=true;$("armyHistoryToggle").setAttribute("aria-expanded","false");}
 form.hidden=!open;$("armyEditProfilePanel").hidden=!open;$("armyHomePanel").hidden=open;$("armyEditProfileToggle").setAttribute("aria-expanded",String(open));
});
$("armyEditProfileClose").addEventListener("click",()=>{
 $("armyEditProfileForm").hidden=true;$("armyEditProfilePanel").hidden=true;$("armyHomePanel").hidden=false;$("armyEditProfileToggle").setAttribute("aria-expanded","false");
});
$("armyHistoryToggle").addEventListener("click",()=>{
 const panel=$("armyHistoryPanel"),open=panel.hidden;
 $("armyEditProfileForm").hidden=true;$("armyEditProfileToggle").setAttribute("aria-expanded","false");
 friendsPanel.hidden=true;$("armyFriendsToggle").setAttribute("aria-expanded","false");
 panel.hidden=!open;$("armyHomePanel").hidden=open;$("armyEditProfilePanel").hidden=true;$("armyEditProfileForm").hidden=true;$("armyHistoryToggle").setAttribute("aria-expanded",String(open));
 if(open)panel.scrollIntoView({behavior:"smooth",block:"start"});
});
$("armyHistoryClose").addEventListener("click",()=>{
 $("armyHistoryPanel").hidden=true;$("armyHomePanel").hidden=false;$("armyHistoryToggle").setAttribute("aria-expanded","false");
});
const friendsPanel=$("armyFriendsPanel"),friendsForm=$("armyFriendsForm");
const friendsTimeFilter=$("armyFriendsTimeFilter"),friendsPeriodInput=$("armyFriendsPeriod");

let myFriendListing=null,friendListings=[],armyFriendsFiltered=[],armyFriendsFilterTimer=null;
const ARMY_FRIENDS_PAGE_SIZE=50;
const armyFriendsList=$("armyFriendsList");
const armyFriendsStage=document.createElement("div");
armyFriendsStage.id="armyFriendsStage";armyFriendsStage.setAttribute("role","region");armyFriendsStage.setAttribute("aria-label","Perfiles de ARMY para intercambiar corazones");armyFriendsStage.tabIndex=0;
armyFriendsList.parentNode.insertBefore(armyFriendsStage,armyFriendsList);armyFriendsStage.append(armyFriendsList);
const armyFriendsPrev=document.createElement("button");armyFriendsPrev.type="button";armyFriendsPrev.id="armyFriendsPrev";armyFriendsPrev.className="army-friends-coverflow-arrow";armyFriendsPrev.textContent="‹";armyFriendsPrev.setAttribute("aria-label","Perfil anterior");
const armyFriendsNext=document.createElement("button");armyFriendsNext.type="button";armyFriendsNext.id="armyFriendsNext";armyFriendsNext.className="army-friends-coverflow-arrow";armyFriendsNext.textContent="›";armyFriendsNext.setAttribute("aria-label","Perfil siguiente");
const armyFriendsStatus=document.createElement("p");armyFriendsStatus.className="army-friends-coverflow-status";armyFriendsStatus.id="armyFriendsCoverflowStatus";armyFriendsStatus.setAttribute("aria-live","polite");
armyFriendsStage.append(armyFriendsPrev,armyFriendsNext);armyFriendsStage.after(armyFriendsStatus);
let armyFriendsActiveIndex=0,armyFriendsTouchStart=null;
function armyFriendsUpdateCoverflow(){
 const cards=[...armyFriendsList.querySelectorAll(":scope > .army-friend-card")],count=cards.length;
 if(!count){armyFriendsStage.style.height="auto";armyFriendsPrev.hidden=true;armyFriendsNext.hidden=true;armyFriendsStatus.textContent="";return;}
 armyFriendsActiveIndex=Math.max(0,Math.min(armyFriendsActiveIndex,count-1));
 cards.forEach((card,index)=>{
  const offset=index-armyFriendsActiveIndex,distance=Math.abs(offset);
  card.style.setProperty("--offset",String(offset));card.style.setProperty("--shift",String(offset*card.offsetWidth*.72)+"px");card.style.setProperty("--rotate",String(offset*-9)+"deg");card.style.setProperty("--scale",String(Math.max(.72,1-distance*.13)));
  card.style.setProperty("--opacity",String(Math.max(.12,1-distance*.38)));card.style.setProperty("--blur",distance===0?"0px":Math.min(2.8,distance*1.05)+"px");
  card.style.setProperty("--stack",String(30-distance));card.setAttribute("aria-hidden",String(distance>1));card.setAttribute("aria-current",distance===0?"true":"false");card.style.pointerEvents=distance<=1?"auto":"none";
 });
 const active=cards[armyFriendsActiveIndex];
 requestAnimationFrame(()=>{if(active?.isConnected)armyFriendsStage.style.height=Math.max(220,active.offsetHeight+12)+"px";});
 const showControls=count>1;armyFriendsPrev.hidden=!showControls;armyFriendsNext.hidden=!showControls;
 armyFriendsStatus.textContent="Perfil "+(armyFriendsActiveIndex+1)+" de "+count;
}
function armyFriendsMoveCoverflow(direction){
 const count=armyFriendsList.querySelectorAll(":scope > .army-friend-card").length;if(count<2)return;
 armyFriendsActiveIndex=(armyFriendsActiveIndex+direction+count)%count;armyFriendsUpdateCoverflow();
}
armyFriendsPrev.addEventListener("click",()=>armyFriendsMoveCoverflow(-1));armyFriendsNext.addEventListener("click",()=>armyFriendsMoveCoverflow(1));
armyFriendsStage.addEventListener("touchstart",event=>{const touch=event.touches?.[0];if(touch)armyFriendsTouchStart={x:touch.clientX,y:touch.clientY};},{passive:true});
armyFriendsStage.addEventListener("touchend",event=>{
 if(!armyFriendsTouchStart)return;const touch=event.changedTouches?.[0],start=armyFriendsTouchStart;armyFriendsTouchStart=null;if(!touch)return;
 const dx=touch.clientX-start.x,dy=touch.clientY-start.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.15)armyFriendsMoveCoverflow(dx<0?1:-1);
},{passive:true});
armyFriendsStage.addEventListener("keydown",event=>{if(event.key==="ArrowLeft"){event.preventDefault();armyFriendsMoveCoverflow(-1);}if(event.key==="ArrowRight"){event.preventDefault();armyFriendsMoveCoverflow(1);}});
window.addEventListener("resize",armyFriendsUpdateCoverflow,{passive:true});

function armyFlag(code){return code&&/^[A-Z]{2}$/.test(code)?String.fromCodePoint(...code.split("").map(char=>127397+char.charCodeAt(0))):"🌐";}
const choeaedolDateTimeFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",hourCycle:"h23"});
const choeaedolDateFormatter=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"});
function choeaedolDayPart(timestamp){if(!timestamp)return "other";const date=new Date(timestamp);const parts=choeaedolDateTimeFormatter.formatToParts(date);const values=Object.fromEntries(parts.map(part=>[part.type,part.value]));const today=choeaedolDateFormatter.format(new Date());const recordDay=values.year+"-"+values.month+"-"+values.day;if(recordDay!==today)return "other";return Number(values.hour)<12?"first":"second";}
function appendArmyFriendsPage(){
 const list=$("armyFriendsList");if(!list)return;
 const fragment=document.createDocumentFragment();
 for(const item of armyFriendsFiltered){
  const card=document.createElement("article");card.className="army-friend-card";
  const main=document.createElement("div");main.className="army-friend-main";
  const name=document.createElement("strong");name.textContent=(item.country_code?armyFlag(item.country_code)+" ":"")+"@"+(item.choeaedol_username||"");
  const detail=document.createElement("small");detail.textContent=(item.choeaedol_period==="first"?"Primeras 12 horas":item.choeaedol_period==="second"?"Después de las 12 horas":"Horario sin indicar")+(item.note?" · "+item.note:"");
  main.append(name,detail);
  if(item.reference_code){const ref=document.createElement("small");ref.className="army-friend-reference";ref.textContent="Código: "+item.reference_code;main.append(ref);}
  const userButton=document.createElement("button");userButton.type="button";userButton.className="army-friend-copy";userButton.textContent="Copiar usuario";userButton.dataset.copyValue=item.choeaedol_username;userButton.dataset.copyLabel="Copiar usuario";userButton.setAttribute("aria-label","Copiar usuario de Choeaedol @"+item.choeaedol_username);card.append(main,userButton);
  if(item.reference_code){const refButton=document.createElement("button");refButton.type="button";refButton.className="army-friend-copy";refButton.textContent="Copiar código";refButton.dataset.copyValue=item.reference_code;refButton.dataset.copyLabel="Copiar código";refButton.setAttribute("aria-label","Copiar código de referencia");card.append(refButton);}
  fragment.append(card);
 }
 list.replaceChildren(fragment);
 armyFriendsUpdateCoverflow();
}
function renderArmyFriends(){
 const list=$("armyFriendsList");if(!list)return;

 const selectedTime=friendsTimeFilter.value;
 armyFriendsFiltered=friendListings.filter(item=>!selectedTime||item.choeaedol_period===selectedTime);
 armyFriendsActiveIndex=0;
 list.replaceChildren();
 if(!armyFriendsFiltered.length){const empty=document.createElement("p");empty.className="army-muted";empty.textContent=friendListings.length?"No hay perfiles disponibles en este horario.":"Todavía no hay perfiles publicados. Puedes ser la primera persona en aparecer.";list.append(empty);armyFriendsUpdateCoverflow();return;}
 appendArmyFriendsPage();
}
function scheduleArmyFriendsFilter(){clearTimeout(armyFriendsFilterTimer);armyFriendsFilterTimer=setTimeout(renderArmyFriends,280);}
$("armyFriendsList").addEventListener("click",async event=>{
 const button=event.target.closest("button[data-copy-value]");if(!button||!$("armyFriendsList").contains(button))return;
 const value=button.dataset.copyValue,label=button.dataset.copyLabel||"Copiar",previous=button.textContent;
 button.textContent="Copiando…";button.disabled=true;
 let copied=false;
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);copied=true;}else throw new Error("Clipboard unavailable");}
 catch(error){const temporary=document.createElement("textarea");temporary.value=value;temporary.style.position="fixed";temporary.style.opacity="0";document.body.append(temporary);temporary.select();try{copied=document.execCommand("copy");}catch(e){copied=false;}temporary.remove();}
 button.textContent=copied?"¡Copiado!":"No se pudo copiar";button.disabled=false;
 clearTimeout(button._copyResetTimer);button._copyResetTimer=setTimeout(()=>{if(button.isConnected)button.textContent=label||previous;},1400);
});
friendsTimeFilter.addEventListener("change",scheduleArmyFriendsFilter);
let armyFriendsLoadPromise=null;
async function loadArmyFriends(){
 if(armyFriendsLoadPromise)return armyFriendsLoadPromise;
 const task=(async()=>{
  $("armyFriendsList").innerHTML='<p class="army-muted">Cargando perfiles…</p>';
  const [{data:rows,error:listError},{data:mine,error:mineError}]=await Promise.all([
   supabase.from("choeaedol_friend_listings").select("id,user_id,display_name,country_code,choeaedol_username,choeaedol_period,reference_code,note,looking_for_exchange,is_active,created_at,updated_at").eq("is_active",true).eq("looking_for_exchange",true).order("created_at",{ascending:false}).limit(50),
   supabase.from("choeaedol_friend_listings").select("id,display_name,country_code,choeaedol_username,choeaedol_period,reference_code,note,is_active").eq("user_id",currentUser.id).maybeSingle()
  ]);
  if(listError)throw listError;if(mineError)throw mineError;
  // La lista solo muestra texto: no consultar perfiles ni generar URLs de fotos.
  friendListings=rows||[];
  myFriendListing=mine||null;
  $("armyFriendsChoeaedol").value=myFriendListing?.choeaedol_username||"";
  $("armyFriendsReference").value=myFriendListing?.reference_code||"";
  $("armyFriendsNote").value=myFriendListing?.note||"";friendsPeriodInput.value=myFriendListing?.choeaedol_period||"";
  $("armyFriendsSave").textContent=myFriendListing?"Actualizar mi perfil":"Publicar mi perfil";
  friendsForm.hidden=false;
  $("armyFriendsDeactivate").hidden=!myFriendListing?.is_active;
  renderArmyFriends();
 })();
 armyFriendsLoadPromise=task;
 try{return await task;}finally{if(armyFriendsLoadPromise===task)armyFriendsLoadPromise=null;}
}
$("armyFriendsToggle").addEventListener("click",async()=>{
 const open=friendsPanel.hidden;
 if(open){$("armyEditProfileForm").hidden=true;$("armyEditProfileToggle").setAttribute("aria-expanded","false");$("armyHistoryPanel").hidden=true;$("armyHistoryToggle").setAttribute("aria-expanded","false");}
 friendsPanel.hidden=!open;$("armyHomePanel").hidden=open;$("armyEditProfilePanel").hidden=true;$("armyEditProfileForm").hidden=true;$("armyFriendsToggle").setAttribute("aria-expanded",String(open));
 if(open){try{await loadArmyFriends();message("armyFriendsMessage","");friendsPanel.scrollIntoView({behavior:"auto",block:"start"});}catch(error){message("armyFriendsMessage",error.message||"No se pudo cargar Choeaedol Friends.");}}
});
$("armyFriendsRefresh").addEventListener("click",async()=>{try{await loadArmyFriends();message("armyFriendsMessage","Lista actualizada.","ok");}catch(error){message("armyFriendsMessage",error.message||"No se pudo actualizar la lista.");}});

friendsForm.addEventListener("submit",async event=>{
 event.preventDefault();if(!currentUser)return;
 const username=$("armyFriendsChoeaedol").value.trim(),period=friendsPeriodInput.value,reference=$("armyFriendsReference").value.trim(),note=$("armyFriendsNote").value.trim();
 if(!username){message("armyFriendsMessage","Escribe tu usuario de Choeaedol.");return;}if(!["first","second"].includes(period)){message("armyFriendsMessage","Selecciona si enviaste tus votos durante las primeras 12 horas o después.");return;}
 const save=$("armyFriendsSave");save.disabled=true;message("armyFriendsMessage","Guardando tu perfil…");
 try{
  const {data:profile,error:profileError}=await supabase.from("army_profiles").select("country_code").eq("user_id",currentUser.id).maybeSingle();
  if(profileError)throw profileError;
  const payload={user_id:currentUser.id,display_name:currentUsername,country_code:profile?.country_code||null,choeaedol_username:username,choeaedol_period:period,reference_code:reference||null,note:note||null,looking_for_exchange:true,is_active:true,updated_at:new Date().toISOString()};
  const {error}=await supabase.from("choeaedol_friend_listings").upsert(payload,{onConflict:"user_id"});
  if(error)throw error;
  await loadArmyFriends();message("armyFriendsMessage","Tu perfil está publicado en Choeaedol Friends.","ok");
 }catch(error){message("armyFriendsMessage",error.message||"No se pudo publicar tu perfil.");}
 finally{save.disabled=false;}
});
$("armyFriendsDeactivate").addEventListener("click",async()=>{
 if(!currentUser||!myFriendListing)return;
 const button=$("armyFriendsDeactivate");button.disabled=true;message("armyFriendsMessage","Eliminando tu perfil…");
 try{
  const {error}=await supabase.from("choeaedol_friend_listings").delete().eq("user_id",currentUser.id);
  if(error)throw error;
  await loadArmyFriends();
  message("armyFriendsMessage","Tu perfil fue eliminado de la lista.","ok");
 }catch(error){message("armyFriendsMessage",error.message||"No se pudo eliminar tu perfil.");}
 finally{button.disabled=false;}
});
let pendingArmyAvatarFile=null,pendingArmyCoverFile=null;
$("armyEditProfileForm").addEventListener("submit",async(event)=>{
 event.preventDefault();
 const countryCode=$("armyCountrySelect").value;
 if(!countryCode){message("armyCountryMessage","Selecciona tu país para continuar.");return;}
 const saveButton=$("armySaveCountry");saveButton.disabled=true;
 message("armyCountryMessage","Guardando cambios…");message("armyPhotoMessage","");
 try{
  const updates={country_code:countryCode};
  for(const [kind,file] of [["avatar",pendingArmyAvatarFile],["cover",pendingArmyCoverFile]]){
   if(!file)continue;
   const blob=await compressArmyProfileImage(file),path=currentUser.id+"/"+kind+".webp";
   const {error:uploadError}=await supabase.storage.from("army-profile-photos").upload(path,blob,{contentType:"image/webp",upsert:true,cacheControl:"3600"});
   if(uploadError)throw uploadError;
   updates[kind==="avatar"?"avatar_path":"cover_path"]=path;
  }
  const {error}=await supabase.from("army_profiles").upsert({user_id:currentUser.id,...updates},{onConflict:"user_id"});
  if(error)throw error;
  pendingArmyAvatarFile=null;pendingArmyCoverFile=null;
  $("armyAvatarFile").value="";$("armyCoverFile").value="";
  $("armyCountryCurrent").textContent="País seleccionado: "+(armyCountries.find(x=>x[0]===countryCode)?.[1]||countryCode);
  const {data:profile,error:profileError}=await supabase.from("army_profiles").select("avatar_path,cover_path").eq("user_id",currentUser.id).maybeSingle();
  if(profileError)throw profileError;
  await loadArmyProfileImages(profile);
  message("armyCountryMessage","Cambios guardados correctamente.","ok");
  await loadCountryMap();
 }catch(error){message("armyCountryMessage",error.message||"No se pudieron guardar los cambios.");}
 finally{saveButton.disabled=false;}
});
async function loadArmyProfileImages(profile){
 for(const [pathKey,imageId,fallbackId] of [["avatar_path","armyAvatarImage","armyAvatarFallback"],["cover_path","armyCoverImage",null]]){
  const path=profile?.[pathKey],img=$(imageId);
  if(!path){img.hidden=true;if(fallbackId)$(fallbackId).hidden=false;continue;}
  const {data,error}=await supabase.storage.from("army-profile-photos").createSignedUrl(path,3600);
  if(error){img.hidden=true;if(fallbackId)$(fallbackId).hidden=false;continue;}
  img.src=data.signedUrl;img.hidden=false;if(fallbackId)$(fallbackId).hidden=true;
 }
}
async function compressArmyProfileImage(file){
 if(!file||!file.type.startsWith("image/"))throw new Error("Selecciona una imagen válida.");
 if(file.size>10*1024*1024)throw new Error("La imagen debe pesar menos de 10 MB.");
 const bitmap=await createImageBitmap(file),scale=Math.min(1,1600/Math.max(bitmap.width,bitmap.height));
 const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
 const ctx=canvas.getContext("2d");ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
 return await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("No se pudo procesar la imagen.")),"image/webp",.86));
}
function previewArmyProfileImage(kind,file){
 const input=$(kind==="avatar"?"armyAvatarFile":"armyCoverFile");
 try{
  if(!file)return;
  if(!file.type.startsWith("image/"))throw new Error("Selecciona una imagen válida.");
  if(file.size>10*1024*1024)throw new Error("La imagen debe pesar menos de 10 MB.");
  const previewUrl=URL.createObjectURL(file);
  if(kind==="avatar"){
   pendingArmyAvatarFile=file;$("armyAvatarImage").src=previewUrl;$("armyAvatarImage").hidden=false;$("armyAvatarFallback").hidden=true;
  }else{
   pendingArmyCoverFile=file;$("armyCoverImage").src=previewUrl;$("armyCoverImage").hidden=false;
  }
  message("armyPhotoMessage","Imagen lista. Pulsa Guardar para aplicar todos los cambios.","ok");
 }catch(error){input.value="";message("armyPhotoMessage",error.message||"No se pudo cargar la imagen.");}
}
$("armyChooseAvatar").addEventListener("click",()=>$("armyAvatarFile").click());
$("armyChooseCover").addEventListener("click",()=>$("armyCoverFile").click());
$("armyAvatarFile").addEventListener("change",event=>previewArmyProfileImage("avatar",event.target.files?.[0]));
$("armyCoverFile").addEventListener("change",event=>previewArmyProfileImage("cover",event.target.files?.[0]));
async function loadProfile(){
 const [{data:usernameRow,error:uErr},{data:existingProfile,error:pErr}] = await Promise.all([
  supabase.from("army_usernames").select("username,created_at").eq("user_id",currentUser.id).single(),
  supabase.from("army_profiles").select("friend_count,country_code,avatar_path,cover_path,created_at").eq("user_id",currentUser.id).maybeSingle()
 ]);
 if(uErr) throw uErr;
 if(pErr) throw pErr;
 currentUsername=usernameRow.username;
 renderPasswordRecoveryAdmin();
 // No intentar crear el perfil durante el inicio de sesión: algunas cuentas
 // ya tienen su fila creada y el upsert puede ser rechazado por RLS.
 // El panel puede abrirse con valores predeterminados y cargar el historial aparte.
 const profile=existingProfile||{friend_count:0,country_code:null,avatar_path:null,cover_path:null};
 const countryCode=profile?.country_code||"";
 $("armyCountrySelect").value=countryCode;
 $("armyCountryCurrent").textContent=countryCode?"País seleccionado: "+(armyCountries.find(x=>x[0]===countryCode)?.[1]||countryCode):"País sin seleccionar.";
 $("armyProfileName").textContent="@"+currentUsername;
 $("armyMemberSince").textContent="Miembro desde "+new Intl.DateTimeFormat("es-MX",{dateStyle:"medium"}).format(new Date(usernameRow.created_at));

 // El acceso y el perfil no deben depender de servicios secundarios.
 dashboard.hidden=false;authBox.hidden=true;
 const dashboardNotice=()=>{
  let notice=$("armyDashboardMessage");
  if(!notice){
   notice=document.createElement("p");
   notice.id="armyDashboardMessage";
   notice.className="army-message";
   notice.setAttribute("role","status");
   notice.setAttribute("aria-live","polite");
   dashboard.insertBefore(notice,dashboard.firstChild);
  }
  return notice;
 };
 try{await loadArmyProfileImages(profile||{});}catch(imageError){console.warn("No se pudieron cargar las imágenes del perfil:",imageError);}
 try{await loadHistory();}catch(historyError){
  console.error("No se pudo cargar el historial ARMY:",historyError);
  $("armyBtsVotesStat").textContent="—";
  dashboardNotice().textContent="Tu sesión está activa. No pudimos cargar el historial de votos; puedes volver a intentarlo actualizando la página.";
 }
 try{await loadCountryMap();}catch(mapError){console.warn("No se pudo cargar el mapa de países:",mapError);}
 try{await loadMnetPlus();}catch(mnetError){console.warn("No se pudo cargar Mnet Plus:",mnetError);}
}
async function loadHistory(){
 const [{data:profile,error:pErr},{data:logs,error:lErr}] = await Promise.all([
  supabase.from("army_profiles").select("friend_count").eq("user_id",currentUser.id).single(),
  supabase.from("army_heart_daily_logs").select("id,log_date,friend_count,hearts_required,voted_hearts,voter_name,target_member,submitted_at").eq("user_id",currentUser.id).order("log_date",{ascending:false}).limit(500)
 ]);
 if(pErr)throw pErr;if(lErr)throw lErr;

 $("armyBtsVotesStat").textContent=(logs||[]).filter(x=>!x.target_member||x.target_member==="BTS").reduce((n,x)=>n+(x.voted_hearts||0),0).toLocaleString("es-MX");
 const memberTotals=["Jin","SUGA","j-hope","RM","Jimin","V","Jungkook"].map(name=>({name,total:(logs||[]).filter(x=>x.target_member===name).reduce((n,x)=>n+(x.voted_hearts||0),0)}));
 const memberBox=$("armyMemberVotes");memberBox.innerHTML="<strong>Recuento de votos por miembro</strong>";
 for(const item of memberTotals){const card=document.createElement("div");card.className="army-member-vote";const name=document.createElement("span");name.textContent=item.name;const total=document.createElement("b");total.textContent=item.total.toLocaleString("es-MX");card.append(name,total);memberBox.append(card);}
 const today=kstDate();
 $("armyDailyBlock").hidden=!approvedForToday;
 $("armyHistory").innerHTML="";
 const todayList=$("armyTodayCertificates");todayList.innerHTML="";
 const todayLogs=(logs||[]).filter(log=>log.log_date===today);
 const pastLogs=(logs||[]).filter(log=>log.log_date!==today);
 if(!todayLogs.length)todayList.innerHTML='<p class="army-muted">Aún no has enviado certificados hoy.</p>';
 if(!pastLogs.length)$("armyHistory").innerHTML='<p class="army-muted">Aún no hay certificados anteriores. Los envíos de hoy aparecen arriba.</p>';
 const makeResendButton=log=>{
  const resend=document.createElement("button");resend.type="button";resend.className="btn secondary army-resend-certificate";resend.textContent="Actualizar certificado";
  resend.addEventListener("click",()=>{
   resendLogId=log.id;resendVoterName=log.voter_name;approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;
   $("armyDailyBlock").hidden=true;$("armyCertificateHeading").textContent="1 · Reenvía tu certificado corregido";$("armySubmitDaily").textContent="Actualizar registro";
   message("armyVerifyStatus","Sube el certificado corregido de @"+resendVoterName+". Se actualizará únicamente este registro de tu cuenta.","ok");
   $("armyCertificate").value="";$("armyCertificate").closest(".army-upload").scrollIntoView({behavior:"smooth",block:"center"});
  });
  return resend;
 };
 const makeHistoryRow=(log,isToday)=>{
  const row=document.createElement("div");row.className="army-history-item";
  const left=document.createElement("span");left.textContent=prettyKstDate(log.log_date)+(log.voter_name?" · @"+log.voter_name:"")+" · "+(log.target_member||"BTS");
  const right=document.createElement("strong");right.textContent=(log.voted_hearts||0).toLocaleString("es-MX")+" votos";
  row.append(left,right);
  const actions=document.createElement("div");actions.className="army-history-actions";
  if(isToday&&log.voter_name)actions.append(makeResendButton(log));
  if(!isToday){
   const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";remove.addEventListener("click",async()=>{
    if(!window.confirm("¿Eliminar este certificado del historial? Esta acción no se puede deshacer y los totales se recalcularán sin este registro."))return;
    remove.disabled=true;remove.textContent="Eliminando…";
    try{
     const {data:deleted,error}=await supabase.from("army_heart_daily_logs").delete().eq("id",log.id).eq("user_id",currentUser.id).select("id");
     if(error)throw error;if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza el historial e inténtalo de nuevo.");
     await loadHistory();
     try{await loadCountryMap();}catch(mapError){console.warn("No se pudo actualizar el ranking tras eliminar el certificado:",mapError);}
    }catch(error){remove.disabled=false;remove.textContent="Eliminar certificado";window.alert(error.message||"No se pudo eliminar el certificado.");}
   });actions.append(remove);
  }
  if(actions.childElementCount)row.append(actions);
  return row;
 };
 for(const log of todayLogs)todayList.append(makeHistoryRow(log,true));
 for(const log of pastLogs)$("armyHistory").append(makeHistoryRow(log,false));
 const chart=$("armyWeeklyChart");chart.innerHTML="";
 const todayDate=new Date(today+"T12:00:00Z"), week=[];
 for(let i=6;i>=0;i--){const d=new Date(todayDate);d.setUTCDate(d.getUTCDate()-i);week.push(d.toISOString().slice(0,10));}
 const weekLogs=week.map(date=>(logs||[]).filter(x=>x.log_date===date).reduce((sum,x)=>sum+(x.voted_hearts||0),0));
 const max=Math.max(1,...weekLogs);
 week.forEach((date,i)=>{
  const log=weekLogs[i],day=document.createElement("div");day.className="army-chart-day";
  const value=document.createElement("strong");value.textContent=log?log.toLocaleString("es-MX"):"—";
  const bar=document.createElement("div");bar.className="army-chart-bar";bar.style.height=(log?Math.max(8,Math.round(log/max*62)):3)+"px";
  const label=document.createElement("small");label.textContent=new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",weekday:"short"}).format(new Date(date+"T12:00:00+09:00")).replace(".","");
  day.append(value,bar,label);chart.append(day);
 });
}
function updateArmyDailyResetCountdown(){
 const output=$("armyDailyResetCountdown");if(!output)return;
 const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Seoul",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date());
 const get=type=>Number(parts.find(part=>part.type===type)?.value||0);
 const remaining=Math.max(0,86400-(get("hour")*3600+get("minute")*60+get("second")+((Date.now()%1000)/1000)));
 const total=Math.ceil(remaining),hours=Math.floor(total/3600),minutes=Math.floor((total%3600)/60),seconds=total%60;
 output.textContent=[hours,minutes,seconds].map(value=>String(value).padStart(2,"0")).join(":");
}
let lastArmyKstDate=kstDate();
window.__btsRegisterSecondTick?.(()=>{
 updateArmyDailyResetCountdown();
 const currentDate=kstDate();
 if(currentDate===lastArmyKstDate)return;
 lastArmyKstDate=currentDate;
 approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;resendLogId=null;resendVoterName=null;approvedMnetCertificate=null;
 $("armyDailyBlock").hidden=true;$("armyCertificate").value="";$("armyWeeklyChart").innerHTML="";if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;if($("armyMnetCertificate"))$("armyMnetCertificate").value="";
 $("armyCertificateHeading").textContent="1 · Verifica tu certificado de Choeaedol";$("armySubmitDaily").textContent="Confirmar registro del certificado";
 message("armyVerifyStatus","Comenzó un nuevo día en Corea (KST). Sube el certificado correspondiente a la nueva fecha.","");
 if(currentUser){
  Promise.allSettled([loadHistory(),loadCountryMap()]).then(results=>results.forEach(result=>{if(result.status==="rejected")console.warn("No se pudo actualizar el resumen diario KST:",result.reason);}));
 }
});
updateArmyDailyResetCountdown();
async function showSession(session){
 currentUser=session.user;approvedForToday=false;
 await loadProfile();
}
async function runArmyLogin(){
 if($("armyLoginButton").disabled)return;
 setAuthMode(true);message("armyAuthMessage","Iniciando sesión…");
 const username=$("armyUsername").value.trim(),password=$("armyPassword").value;
 try{
  const {data,error}=await supabase.auth.signInWithPassword({email:usernameEmail(username),password});
  if(error)throw error;
  if(!data.session)throw new Error("No se pudo iniciar la sesión. Comprueba tus datos.");
  await showSession(data.session);
 }catch(e){message("armyAuthMessage",e.message||"No pudimos iniciar sesión.");}
 finally{setAuthMode(false);}
}
$("armyLoginButton").addEventListener("click",runArmyLogin);
authForm.addEventListener("submit",async(event)=>{
 event.preventDefault();
 await runArmyLogin();
});
$("armySignupButton").addEventListener("click",async()=>{
 const username=$("armyUsername").value.trim(),password=$("armyPassword").value;
 if(!/^[A-Za-z0-9][A-Za-z0-9._-]{2,19}$/.test(username)){message("armyAuthMessage","El usuario debe tener entre 3 y 20 caracteres: letras, números, punto, guion o guion bajo.");return;}
 if(password.length<8||password.length>72){message("armyAuthMessage","La contraseña debe tener entre 8 y 72 caracteres.");return;}
 setAuthMode(true);message("armyAuthMessage","Creando tu cuenta…");
 try{
  const {data,error}=await supabase.functions.invoke("army-username-signup",{body:{username,password}});
  if(error){
   let detail=null;
   try{detail=await error.context?.clone?.().json();}catch(_){}
   throw new Error(detail?.error||error.message||"No pudimos crear la cuenta.");
  }
  if(data?.ok!==true)throw new Error(data?.error||"No pudimos completar el registro. Inténtalo de nuevo.");
  const login=await supabase.auth.signInWithPassword({email:usernameEmail(username),password});
  if(login.error)throw login.error;await showSession(login.data.session);
 }catch(e){message("armyAuthMessage",e.message||"No pudimos crear la cuenta.");}
 finally{setAuthMode(false);}
});
$("armyLogoutButton").addEventListener("click",async()=>{await supabase.auth.signOut();currentUser=null;currentUsername="";approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;resendLogId=null;resendVoterName=null;approvedMnetCertificate=null;mnetCountryTotals=[];if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;dashboard.hidden=true;authBox.hidden=false;message("armyAuthMessage","Has cerrado sesión.");});
async function requireArmyCountryForCertificate(){
 if(!currentUser)throw new Error("Inicia sesión para registrar tu certificado.");
 const {data:profile,error}=await supabase.from("army_profiles").select("country_code").eq("user_id",currentUser.id).maybeSingle();
 if(error)throw error;
 const countryCode=profile?.country_code||"";
 $("armyCountrySelect").value=countryCode;
 $("armyCountryCurrent").textContent=countryCode?"País seleccionado: "+(armyCountries.find(x=>x[0]===countryCode)?.[1]||countryCode):"País sin seleccionar.";
 if(countryCode)return true;
 approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;
 $("armyDailyBlock").hidden=true;
 const form=$("armyEditProfileForm");
 form.hidden=false;
 $("armyEditProfileToggle").setAttribute("aria-expanded","true");
 message("armyVerifyStatus","Antes de registrar tu certificado, es necesario seleccionar tu país en tu perfil: Editar perfil > País. Guarda los cambios y vuelve a subir tu certificado.","error");
 form.scrollIntoView({behavior:"smooth",block:"center"});
 $("armyCountrySelect").focus({preventScroll:true});
 return false;
}
$("armyCertificate").addEventListener("change",async(event)=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;$("armyDailyBlock").hidden=true;
 const clear=()=>{input.value="";};
 if(certificateOcrRunActive){message("armyVerifyStatus","Ya hay una lectura en curso. Espera a que termine.","error");return;}
 try{if(!(await requireArmyCountryForCertificate())){clear();return;}}catch(countryError){message("armyVerifyStatus",countryError.message||"No se pudo comprobar el país de tu perfil. Intenta de nuevo.","error");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024){message("armyVerifyStatus","Formato no admitido. Usa JPG, PNG o WEBP de máximo 8 MB.","error");clear();return;}
 // Usuario de Choeaedol obligatorio: con el nombre escrito, el lector solo
 // verifica los votos y la fecha del certificado de cada día; el nombre ya
 // no se lee de la imagen y el escaneo es más rápido. Se recuerda en este
 // navegador y, si está vacío, se usa el guardado en Friends.
 const manualChoeaedolInput=$("armyManualChoeaedol");
 if(manualChoeaedolInput&&!manualChoeaedolInput.value){try{manualChoeaedolInput.value=localStorage.getItem("armyManualChoeaedol")||"";}catch(storageError){}}
 let manualChoeaedolName=(manualChoeaedolInput?.value||"").trim();
 if(!manualChoeaedolName){manualChoeaedolName=($("armyFriendsChoeaedol")?.value||"").trim();if(manualChoeaedolInput&&manualChoeaedolName)manualChoeaedolInput.value=manualChoeaedolName;}
 if(!manualChoeaedolName){message("armyVerifyStatus","Escribe tu usuario de Choeaedol para verificar el certificado. Así el lector solo tiene que leer los votos y la fecha.","error");clear();return;}
 if(!/^[A-Za-z0-9][A-Za-z0-9._-]{2,19}$/.test(manualChoeaedolName)){message("armyVerifyStatus","Escribe un usuario de Choeaedol válido (3 a 20 caracteres: letras, números, punto, guion o guion bajo).","error");clear();return;}
 try{localStorage.setItem("armyManualChoeaedol",manualChoeaedolName);}catch(storageError){}
 certificateOcrRunActive=true;input.disabled=true;
 message("armyVerifyStatus","Leyendo certificado…");
 const readingPanelId="armyCertificateReadingFields";
 let readingPanel=document.getElementById(readingPanelId);
 if(!readingPanel){
  readingPanel=document.createElement("section");readingPanel.id=readingPanelId;
  readingPanel.setAttribute("role","status");readingPanel.setAttribute("aria-live","polite");
  readingPanel.style.cssText="margin:12px 0;padding:12px 14px;border:1px solid #e5d9f0;border-radius:10px;background:#fbf9fe;color:#30243d";
  const heading=document.createElement("p");heading.textContent="Datos del certificado";heading.style.cssText="font-weight:700;margin:0 0 8px";
  readingPanel.append(heading);
  for(const [key,label] of [["username","Usuario"],["date","Fecha del certificado"],["hearts","Votos"]]){
   const line=document.createElement("p");line.style.cssText="display:flex;justify-content:space-between;gap:12px;margin:6px 0;font-size:14px";
   const name=document.createElement("span");name.textContent=label;
   const value=document.createElement("strong");value.id="armyCertificateReading_"+key;value.textContent="Identificando…";value.style.cssText="text-align:right;font-weight:600";
   line.append(name,value);readingPanel.append(line);
  }
  const status=$("armyVerifyStatus");
  status?.insertAdjacentElement("afterend",readingPanel);
 }
 // El panel muestra "Completado" cuando el dato cargó, en lugar del valor
 // leído: los valores del OCR pueden salir erróneos y se revisan en el
 // mensaje de aprobación y en el bloque diario antes de confirmar.
 const updateReadingField=(key,value,failed=false)=>{
  const target=$("armyCertificateReading_"+key);
  if(!target)return;
  if(value==="Identificando…"){target.textContent=value;return;}
  target.textContent=failed?"No se pudo identificar":"Completado";
 };
 for(const key of ["username","date","hearts"])updateReadingField(key,"Identificando…");
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const candidateCertificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  if(Math.min(bitmap.width,bitmap.height)<250||Math.max(bitmap.width,bitmap.height)<350){bitmap.close?.();throw new Error("La imagen es demasiado pequeña para leer el certificado con fiabilidad. Usa una imagen completa y nítida; el lado corto debe medir al menos 250 px y el largo 350 px.");}
  // Normaliza orientación y mejora contraste en el propio navegador; la foto no se envía a un servidor OCR.
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  const rotateForPortrait=sourceWidth>sourceHeight;
  const scale=Math.min(2,2200/Math.max(sourceWidth,sourceHeight));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round((rotateForPortrait?sourceHeight:sourceWidth)*scale));
  canvas.height=Math.max(1,Math.round((rotateForPortrait?sourceWidth:sourceHeight)*scale));
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw new Error("Tu navegador no pudo preparar la fotografía. Intenta con otro navegador.");
  // Invierte el fondo oscuro en un único recorrido de píxeles. Los nuevos
  // certificados no traen corazón decorativo, así que ya no se borra nada.
  const colorCanvas=document.createElement("canvas");
  colorCanvas.width=canvas.width;colorCanvas.height=canvas.height;
  const colorCtx=colorCanvas.getContext("2d",{willReadFrequently:true});
  if(!colorCtx)throw new Error("No pudimos preparar los colores de la fotografía.");
  if(rotateForPortrait){colorCtx.translate(colorCanvas.width,0);colorCtx.rotate(Math.PI/2);colorCtx.drawImage(source,0,0,colorCanvas.height,colorCanvas.width);}
  else colorCtx.drawImage(source,0,0,colorCanvas.width,colorCanvas.height);
  const colorPixels=colorCtx.getImageData(0,0,colorCanvas.width,colorCanvas.height);
  let luminanceSum=0,luminanceCount=0;
  for(let p=0;p<colorPixels.data.length;p+=4*997){luminanceSum+=.299*colorPixels.data[p]+.587*colorPixels.data[p+1]+.114*colorPixels.data[p+2];luminanceCount++;}
  const meanLuminance=luminanceSum/Math.max(1,luminanceCount);
  const isDarkCertificate=meanLuminance<120;
  for(let p=0;p<colorPixels.data.length;p+=4){
   const red=colorPixels.data[p],green=colorPixels.data[p+1],blue=colorPixels.data[p+2];
   if(isDarkCertificate){
    // Blanco y negro: solo quedan las letras brillantes; las líneas doradas
    // del fondo desaparecen.
    const lum=.299*red+.587*green+.114*blue;
    const v=lum>120?255:0;
    colorPixels.data[p]=v;colorPixels.data[p+1]=v;colorPixels.data[p+2]=v;
   }
  }
  colorCtx.putImageData(colorPixels,0,0);
  ctx.filter="grayscale(1) contrast(1.25) brightness(1.04)";
  ctx.drawImage(colorCanvas,0,0);
  ctx.filter="none";
  // Solo la mitad inferior: ahí están el usuario, la fecha y los votos. El
  // logo y el encabezado no se leen y el OCR va mucho más rápido.
  const lowerTop=Math.floor(canvas.height*0.60);
  const lowerCanvas=document.createElement("canvas");
  lowerCanvas.width=canvas.width;lowerCanvas.height=canvas.height-lowerTop;
  const lowerCtx=lowerCanvas.getContext("2d");
  if(!lowerCtx)throw new Error("No se pudo recortar el certificado.");
  lowerCtx.drawImage(canvas,0,lowerTop,canvas.width,lowerCanvas.height,0,0,canvas.width,lowerCanvas.height);
  bitmap.close?.();
  // Lector dedicado al certificado 41st Golden Disc Awards · Main Award · BTS.
  // Una pasada inicial y recortes de respaldo solo para campos ausentes o dudosos.
  const stopOcrWorkerWithoutBlocking=worker=>{
   if(tesseractWorker===worker)tesseractWorker=null;
   // No esperar terminate(): algunos workers quedan bloqueados también al cerrarse.
   try{Promise.race([Promise.resolve(worker?.terminate?.()),new Promise(resolve=>setTimeout(resolve,1200))]).catch(()=>{});}catch(_){}
  };
  const recognizeWithTimeout=async(image,timeoutMs=30000)=>{
   const worker=tesseractWorker;
   if(!worker)throw new Error("El motor OCR no está disponible. Vuelve a seleccionar la imagen.");
   let timer;
   try{
    return await Promise.race([
     worker.recognize(image),
     new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("El reconocimiento OCR está tardando más de lo esperado. Vuelve a intentarlo con la imagen completa y nítida.")),timeoutMs);})
    ]);
   }catch(error){
    stopOcrWorkerWithoutBlocking(worker);
    throw error;
   }finally{clearTimeout(timer);}
  };
  const setOcrMode=async(psm,whitelist="")=>{
   const worker=tesseractWorker;
   if(!worker)throw new Error("El motor OCR se detuvo. Vuelve a subir el certificado.");
   let timer;
   try{
    await Promise.race([
     worker.setParameters({tessedit_pageseg_mode:String(psm),tessedit_char_whitelist:whitelist}),
     new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("La preparación de la lectura tardó demasiado. Vuelve a intentarlo con la imagen completa y nítida.")),15000);})
    ]);
   }catch(error){
    stopOcrWorkerWithoutBlocking(worker);
    throw error;
   }finally{clearTimeout(timer);}
  };
  const readCertificateRegion=async(x0Ratio,y0Ratio,x1Ratio,y1Ratio,psm,whitelist,binarize=false)=>{
   const x0=Math.max(0,Math.floor(lowerCanvas.width*x0Ratio));
   const y0=Math.max(0,Math.floor(lowerCanvas.height*y0Ratio));
   const x1=Math.min(lowerCanvas.width,Math.ceil(lowerCanvas.width*x1Ratio));
   const y1=Math.min(lowerCanvas.height,Math.ceil(lowerCanvas.height*y1Ratio));
   const sourceWidth=Math.max(1,x1-x0),sourceHeight=Math.max(1,y1-y0);
   const scale=Math.min(3,1900/sourceWidth,650/sourceHeight);
   const crop=document.createElement("canvas");
   crop.width=Math.max(1,Math.round(sourceWidth*scale));
   crop.height=Math.max(1,Math.round(sourceHeight*scale));
   const cropCtx=crop.getContext("2d",{willReadFrequently:true});
   if(!cropCtx)throw new Error("No se pudo preparar una zona del certificado.");
   cropCtx.imageSmoothingEnabled=true;cropCtx.imageSmoothingQuality="high";
   cropCtx.filter="grayscale(1) contrast(1.55) brightness(1.08)";
   cropCtx.drawImage(lowerCanvas,x0,y0,sourceWidth,sourceHeight,0,0,crop.width,crop.height);
   cropCtx.filter="none";
   if(binarize){
    // Blanco y negro puro: las letras doradas finas se pierden en el fondo
    // con brillos, pero con umbral sí se distinguen del fondo oscuro.
    const pixels=cropCtx.getImageData(0,0,crop.width,crop.height);
    for(let p=0;p<pixels.data.length;p+=4){
     const lum=.299*pixels.data[p]+.587*pixels.data[p+1]+.114*pixels.data[p+2];
     const v=lum>130?255:0;
     pixels.data[p]=v;pixels.data[p+1]=v;pixels.data[p+2]=v;
    }
    cropCtx.putImageData(pixels,0,0);
   }
   await setOcrMode(psm,whitelist);
   const read=await recognizeWithTimeout(crop,30000);
   return String(read.data?.text||"").trim();
  };

  if(!tesseractWorker){
   let importTimer;
   const mod=await Promise.race([
    import("https://cdn.jsdelivr.net/npm/tesseract.js@7/+esm"),
    new Promise((_,reject)=>{importTimer=setTimeout(()=>reject(new Error("No se pudo cargar el motor OCR desde la conexión. Comprueba internet y vuelve a intentarlo.")),15000);})
   ]).finally(()=>clearTimeout(importTimer));
   const createWorker=mod.createWorker||mod.default?.createWorker;
   if(typeof createWorker!=="function")throw new Error("No se pudo cargar el lector OCR. Recarga la página e inténtalo de nuevo.");
   let initTimer,initTimedOut=false;
   try{
    const workerPromise=createWorker("eng",1).then(async worker=>{
     if(initTimedOut){try{Promise.resolve(worker.terminate()).catch(()=>{});}catch(_){}return null;}
     return worker;
    });
    tesseractWorker=await Promise.race([
     workerPromise,
     new Promise((_,reject)=>{initTimer=setTimeout(()=>{initTimedOut=true;reject(new Error("La lectura tardó demasiado en comenzar. Comprueba tu conexión y vuelve a intentarlo."));},20000);})
    ]);
    if(!tesseractWorker)throw new Error("El motor OCR se reinició. Vuelve a seleccionar el certificado.");
   }finally{clearTimeout(initTimer);}
  }

  // Leer únicamente el bloque inferior enmarcado: usuario, fecha KST y corazones.
  // No ejecutar OCR sobre el encabezado ni sobre el nombre/período de la votación.
  let usernameText="",dateText="",heartsText="";
  const datePattern=/(?:20\d{2}[.\-/ ]\d{1,2}[.\-/ ]\d{1,2}|\d{1,2}[.\-/ ]\d{1,2}[.\-/ ]20\d{2}|(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:tember)?|sept|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?|enero|ene|febrero|feb|marzo|mar|abril|abr|mayo|junio|jun|julio|jul|agosto|ago|septiembre|setiembre|octubre|oct|noviembre|nov|diciembre|dic)\s+\d{1,2},?\s+20\d{2}|\d{1,2}\s+(?:de\s+)?(?:january|february|march|april|may|june|july|august|september|october|november|december|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)(?:\s+de)?\s+20\d{2}|20\d{2}\s*年\s*\d{1,2}\s*月\s*\d{1,2})/i;
  // Las tres zonas enmarcadas se leen por separado. El encabezado no forma parte del OCR.
  // Un solo worker Tesseract: los tres recortes se procesan en secuencia para evitar colisiones.
  usernameText=manualChoeaedolName||await readCertificateRegion(.27,.2125,.73,.3875,8,"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-");
  // Segunda lectura binarizada del mismo recorte: las letras doradas finas
  // ("ROMI7") se confunden en la primera pasada (I7→y, M→W). Se prefiere el
  // candidato con número, que es el que conserva la forma del usuario.
  const usernameBinarizedText=manualChoeaedolName?"":await readCertificateRegion(.27,.2125,.73,.3875,7,"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-",true);
  const usernameLineText=manualChoeaedolName?"":await readCertificateRegion(.27,.2125,.73,.3875,7,"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-");
  const pickUsernameCandidate=texts=>{
   const found=texts.flatMap(text=>(String(text||"").match(/@?[A-Za-z0-9][A-Za-z0-9_.-]{1,30}/g)||[]).map(token=>token.replace(/^@/,"")))
    .filter(token=>!["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"].includes(token.toUpperCase()));
   return found.find(token=>/\d/.test(token))||found.sort((a,b)=>b.length-a.length)[0]||"";
  };
  const pickedUsername=pickUsernameCandidate([usernameText,usernameBinarizedText,usernameLineText]);
  if(pickedUsername)usernameText=pickedUsername;
  const progressiveUsername=usernameText.match(/@?([A-Za-z0-9][A-Za-z0-9_.-]{1,30})/)?.[1]||"";
  updateReadingField("username",progressiveUsername?"@"+progressiveUsername:"",!progressiveUsername);
  dateText=await readCertificateRegion(.12,.3625,.88,.5375,7,"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789() -");
  const progressiveDate=dateText.replace(/\s+/g," ").trim();
  updateReadingField("date",progressiveDate||"",!progressiveDate);
  // La píldora se lee como línea (PSM 7), no como palabra única (PSM 8):
  // con PSM 8 el lector devolvía solo "4" de "400". La imagen ya viene en
  // blanco y negro, así que no hace falta una segunda pasada binarizada.
  heartsText=await readCertificateRegion(.16,.525,.84,.75,7,"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789| ");
  // La cifra real es el token numérico más largo de la píldora: el OCR puede
  // recortar dígitos ("400"→"4"), pero casi nunca inventa dígitos de más.
  const pickHeartCount=texts=>{
   const numbers=texts.flatMap(text=>(String(text||"").match(/\d[\d.,\s\u00a0]*/g)||[]).map(value=>value.replace(/[.,\s\u00a0]/g,"")).filter(value=>/^\d+$/.test(value)));
   if(!numbers.length)return NaN;
   numbers.sort((a,b)=>b.length-a.length);
   return Number(numbers[0]);
  };
  const progressiveCount=pickHeartCount([heartsText]);
  updateReadingField("hearts",Number.isSafeInteger(progressiveCount)&&progressiveCount>0?progressiveCount.toLocaleString("es-MX")+" corazones":"",!Number.isSafeInteger(progressiveCount)||progressiveCount<=0);
  // Solo el formato nuevo: el usuario sale de su recorte (o se escribe a
  // mano), los votos salen de la píldora y la fecha de su recorte. No se
  // busca ninguna etiqueta del formato anterior.
  let parsedFields={voterRaw:"",certificateVoterName:null,heartLabelFound:false,certificateVotedHearts:NaN};
  const usernameCandidate=usernameText.match(/@?([A-Za-z0-9][A-Za-z0-9_.-]{1,30})/)?.[1]||"";
  if(!parsedFields.certificateVoterName&&usernameCandidate&&!["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"].includes(usernameCandidate.toUpperCase())){
   parsedFields.voterRaw=usernameCandidate;
   parsedFields.certificateVoterName=usernameCandidate;
  }
  // La cifra de la píldora es la autoridad: el número más largo que se lea
  // en el recorte ("400", no "4").
  const isolatedHeartCount=pickHeartCount([heartsText]);
  if(Number.isSafeInteger(isolatedHeartCount)&&isolatedHeartCount>0){
   parsedFields.heartLabelFound=true;
   parsedFields.certificateVotedHearts=isolatedHeartCount;
  }

  // El nombre de usuario se toma únicamente de su recorte dedicado.
  const cropUsername=usernameText.match(/@?([A-Za-z0-9][A-Za-z0-9_.-]{1,30})/)?.[1]||"";
  if(cropUsername){
   parsedFields.voterRaw=cropUsername;
   parsedFields.certificateVoterName=cropUsername;
  }
  // Corrige confusiones del OCR (I7→y, M→W) con el nombre que esta cuenta ya
  // registró antes: si el nombre más frecuente del historial se parece al
  // leído (1-2 letras de diferencia), se usa el del historial. Nunca inventa
  // un nombre nuevo ni cambia un nombre que ya coincide.
  // El nombre manual es el que escribe la usuaria: no se corrige con el historial.
  if(!manualChoeaedolName&&parsedFields.certificateVoterName){
   try{
    const {data:historyRows,error:historyError}=await supabase.from("army_heart_daily_logs").select("voter_name").eq("user_id",currentUser.id).limit(500);
    if(!historyError&&historyRows?.length){
     const counts=new Map();
     for(const row of historyRows){const n=String(row.voter_name||"").trim();if(n)counts.set(n.toLowerCase(),{name:n,count:(counts.get(n.toLowerCase())?.count||0)+1});}
     let frequentName=null,frequentCount=0;
     for(const entry of counts.values())if(entry.count>frequentCount){frequentName=entry.name;frequentCount=entry.count;}
     const levenshtein=(a,b)=>{
      const dp=Array.from({length:b.length+1},(_,j)=>j);
      for(let i=1;i<=a.length;i++){let prev=dp[0];dp[0]=i;for(let j=1;j<=b.length;j++){const tmp=dp[j];dp[j]=Math.min(dp[j]+1,dp[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=tmp;}}
      return dp[b.length];
     };
     const candidate=parsedFields.certificateVoterName;
     if(frequentName&&frequentCount>=2&&frequentName.toLowerCase()!==candidate.toLowerCase()&&levenshtein(candidate.toLowerCase(),frequentName.toLowerCase())<=2){
      parsedFields.voterRaw=frequentName;
      parsedFields.certificateVoterName=frequentName;
     }
    }
   }catch(historyError){console.warn("No se pudo contrastar el usuario con el historial:",historyError);}
  }
  const isGoldenDiscMainAward=true; // No se lee ni valida el título de la votación.
  const voterRaw=parsedFields.voterRaw;
  const certificateVoterName=parsedFields.certificateVoterName;
  const heartLabelFound=parsedFields.heartLabelFound;
  const certificateVotedHearts=parsedFields.certificateVotedHearts;
  updateReadingField("username",certificateVoterName?"@"+certificateVoterName:"",!certificateVoterName);
  updateReadingField("hearts",Number.isSafeInteger(certificateVotedHearts)&&certificateVotedHearts>0?certificateVotedHearts.toLocaleString("es-MX")+" corazones":"",!Number.isSafeInteger(certificateVotedHearts)||certificateVotedHearts<=0);
  if(!certificateVoterName)throw new Error("No pudimos identificar el usuario del certificado. Comprueba que el nombre de Choeaedol esté visible y vuelve a intentarlo.");
  if(!heartLabelFound||!Number.isSafeInteger(certificateVotedHearts)||certificateVotedHearts<=0)throw new Error("No pudimos leer con seguridad la cifra de “Corazones votados”. No se registró ningún voto. Intenta con una captura completa y nítida.");

  // Este formato corresponde exclusivamente al grupo BTS; no se detectan miembros individuales.
  const certificateTargetMember="BTS";
  if(!Number.isSafeInteger(certificateVotedHearts)||certificateVotedHearts<0)throw new Error("No pudimos reconocer automáticamente la cantidad exacta de “Corazones votados”. No se guardó ningún voto.");

  const months={january:"01",jan:"01",february:"02",feb:"02",march:"03",mar:"03",april:"04",apr:"04",may:"05",june:"06",jun:"06",july:"07",jul:"07",august:"08",aug:"08",september:"09",sep:"09",sept:"09",october:"10",oct:"10",november:"11",nov:"11",december:"12",dec:"12",enero:"01",ene:"01",febrero:"02",marzo:"03",abril:"04",mayo:"05",junio:"06",julio:"07",agosto:"08",septiembre:"09",setiembre:"09",octubre:"10",noviembre:"11",diciembre:"12"};
  let certDate=null;
  // Lee la fecha junto a su etiqueta y tolera saltos de línea típicos del OCR de iPhone.
  // La comparación final sigue usando exclusivamente el día de Corea (KST).
  // La fecha del certificado se extrae exclusivamente del recorte inferior (debajo del usuario).
  // Se ignora por completo el texto del encabezado, incluido el período de votación y sus fechas.
  const dateContext=String(dateText||"");
  const normalizeDateText=value=>String(value||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
   .replace(/\b(?:kst|utc[+-]?\d*)\b/g," ")
   // Admite ordinales ingleses (2nd, 1st, 3rd, 4th) y ruido OCR habitual.
   .replace(/\b(\d{1,2})(?:st|nd|rd|th)\b/g,"$1")
   .replace(/\b2[o]([0-9]{2})\b/g,"20$1")
   .replace(/(?<=\d)[o](?=\d)/g,"0")
   .replace(/\b(20\d)[o]\b/g,"$10")
   .replace(/[,./_()\-]+/g," ").replace(/\s+/g," ").trim();
  const monthNames="january|jan|february|feb|march|mar|april|apr|may|june|jun|july|jul|august|aug|september|sept|sep|october|oct|november|nov|december|dec|enero|ene|febrero|feb|marzo|mar|abril|abr|mayo|may|junio|jun|julio|jul|agosto|ago|septiembre|setiembre|sept|sep|octubre|oct|noviembre|nov|diciembre|dic|janeiro|fevereiro|marco|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro";
  const validDateParts=(year,month,day)=>{
   const date=new Date(Date.UTC(year,month-1,day));
   return year>=2000&&year<=2100&&date.getUTCFullYear()===year&&date.getUTCMonth()===month-1&&date.getUTCDate()===day;
  };
  const formatDate=(year,month,day)=>String(year).padStart(4,"0")+"-"+String(month).padStart(2,"0")+"-"+String(day).padStart(2,"0");
  const parseCertificateDate=value=>{
   const raw=String(value||"");
   // Formatos coreanos/chinos: 2026年12月02日 (también acepta separadores).
   const eastAsian=/(20\d{2})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日?/.exec(raw);
   if(eastAsian){const y=+eastAsian[1],m=+eastAsian[2],d=+eastAsian[3];if(validDateParts(y,m,d))return formatDate(y,m,d);}
   const normalized=normalizeDateText(raw);
   // Formatos compactos YYYYMMDD y YYYYMMDD con espacios añadidos por OCR.
   const compact=/\b(20\d{2})(\d{2})(\d{2})\b/.exec(normalized);
   if(compact){const y=+compact[1],m=+compact[2],d=+compact[3];if(validDateParts(y,m,d))return formatDate(y,m,d);}
   // Mes escrito: December 2, 2026 / 2 de diciembre de 2026 / 2 dic 2026.
   const named=new RegExp("\\b("+monthNames+")\\s+(\\d{1,2})\\s+(20\\d{2})\\b|\\b(\\d{1,2})\\s+(?:de\\s+)?("+monthNames+")(?:\\s+de)?\\s+(20\\d{2})\\b","i").exec(normalized);
   if(named){
    const monthName=named[1]||named[5];
    const month=Number(months[monthName]||({abr:"04",ago:"08",dic:"12",janeiro:"01",fevereiro:"02",marco:"03",maio:"05",junho:"06",julho:"07",setembro:"09",outubro:"10",dezembro:"12"}[monthName]));
    const day=Number(named[2]||named[4]),year=Number(named[3]||named[6]);
    if(month&&validDateParts(year,month,day))return formatDate(year,month,day);
   }
   // ISO y-m-d / y.m.d, y/m/d; también DD-MM-YYYY y MM-DD-YYYY.
   const yearFirst=/\b(20\d{2})\s+(\d{1,2})\s+(\d{1,2})\b/.exec(normalized);
   if(yearFirst){const y=+yearFirst[1],m=+yearFirst[2],d=+yearFirst[3];if(validDateParts(y,m,d))return formatDate(y,m,d);}
   const dayMonthYear=/\b(\d{1,2})\s+(\d{1,2})\s+(20\d{2})\b/.exec(normalized);
   if(dayMonthYear){
    const a=+dayMonthYear[1],b=+dayMonthYear[2],y=+dayMonthYear[3];
    // Si solo una interpretación es posible, se usa. Si ambas son posibles,
    // se rechaza por ambigüedad para no aprobar accidentalmente otro día.
    const dmy=validDateParts(y,b,a),mdy=validDateParts(y,a,b);
    if(dmy&&!mdy)return formatDate(y,b,a);
    if(mdy&&!dmy)return formatDate(y,a,b);
   }
   return null;
  };
  // No se analiza el período de votación. Solo se acepta la fecha localizada en el recorte inferior del certificado.
  const parseNamedMonthDate=value=>{
   const normalized=normalizeDateText(value);
   const named=new RegExp("\\b("+monthNames+")\\s+(\\d{1,2})\\s+(20\\d{2})\\b|\\b(\\d{1,2})\\s+(?:de\\s+)?("+monthNames+")(?:\\s+de)?\\s+(20\\d{2})\\b","i").exec(normalized);
   if(!named)return null;
   const monthName=named[1]||named[5];
   const month=Number(months[monthName]||({abr:"04",ago:"08",dic:"12",janeiro:"01",fevereiro:"02",marco:"03",maio:"05",junho:"06",julho:"07",setembro:"09",outubro:"10",dezembro:"12"}[monthName]));
   const day=Number(named[2]||named[4]),year=Number(named[3]||named[6]);
   return month&&validDateParts(year,month,day)?formatDate(year,month,day):null;
  };
  // Fuente única de fecha: el recorte bajo el nombre del votante. No se consulta el OCR completo,
  // porque allí aparece el rango del período de votación (dos fechas que no deben confundirse).
  const dateOnlyText=String(dateText||"").split(/\r?\n/).filter(Boolean).join(" ");
  certDate=parseNamedMonthDate(dateOnlyText)||parseCertificateDate(dateOnlyText)||null;
  updateReadingField("date",certDate?prettyKstDate(certDate)+" (KST)":"",!certDate);
  if(!certDate)throw new Error("No pudimos reconocer la fecha del certificado. El lector no pudo interpretar el día, mes y año; intenta una captura completa y nítida donde aparezca la fecha.");
  // Estructura común de extracción. Los datos se validan y registran desde
  // este objeto, sin aceptar valores introducidos manualmente por el usuario.
  const certificateStructuredData={
   tipo_certificado:isGoldenDiscMainAward?"41st Golden Disc Awards - Main Award":"Certificado de votación",
   plataforma:"CHOEAEDOL",
   artista_o_grupo:certificateTargetMember||"BTS",
   detalles_votacion:{
    nombre_votante:certificateVoterName,
    fecha_votacion:certDate+" (KST)",
    corazones_votados:String(certificateVotedHearts)
   }
  };
  if(!certificateStructuredData.detalles_votacion.nombre_votante||
     !/^\d{4}-\d{2}-\d{2} \(KST\)$/.test(certificateStructuredData.detalles_votacion.fecha_votacion)||
     !/^\d+$/.test(certificateStructuredData.detalles_votacion.corazones_votados))
   throw new Error("No pudimos extraer todos los datos del certificado con seguridad. No se registró ningún voto.");
  if(certDate!==kstDate())throw new Error("El certificado indica "+certDate+", pero hoy en Corea (KST) es "+kstDate()+". Revisa que hayas seleccionado la captura del día correcto.");
  const {data:todayVoters,error:todayVotersError}=await supabase.from("army_heart_daily_logs").select("id,voter_name").eq("user_id",currentUser.id).eq("log_date",certDate);
  if(todayVotersError)throw todayVotersError;
  const sameVoterRecord=(todayVoters||[]).find(x=>(x.voter_name||"").trim().toLowerCase()===certificateVoterName.toLowerCase());
  if(resendLogId){if(!resendVoterName||certificateVoterName.toLowerCase()!==resendVoterName.trim().toLowerCase())throw new Error("El certificado corregido debe pertenecer al mismo usuario de Choeaedol: @"+resendVoterName+".");if(!sameVoterRecord||sameVoterRecord.id!==resendLogId)throw new Error("No encontramos el registro original para reenviarlo. Actualiza tu historial e inténtalo otra vez.");}
  else if(sameVoterRecord)throw new Error("Ya registraste un certificado de @"+certificateVoterName+" para hoy. Usa “Reenviar certificado” en ese registro para corregirlo.");
  $("armyVotedHeartsInput").textContent=certificateVotedHearts.toLocaleString("es-MX");$("armyVotedHeartsHelp").textContent=""
  approvedTargetMember=certificateTargetMember;
  approvedVotedHearts=certificateVotedHearts;approvedVoterName=certificateVoterName;approvedTargetMember=certificateTargetMember;
  approvedCertificateHash=candidateCertificateHash;approvedCertificateDate=certDate;approvedForToday=true;
  $("armyDailyBlock").hidden=false;
  message("armyVerifyStatus","Certificado aprobado para @"+certificateVoterName+". Se registrará dentro de tu mismo perfil de la página.","ok");
 }catch(e){approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;message("armyVerifyStatus",e.message||"No pudimos revisar el certificado.","error");}
 finally{
  clear();input.disabled=false;certificateOcrRunActive=false;
  if(readingPanel){const verify=$("armyVerifyStatus");if(verify&&readingPanel.previousElementSibling!==verify)verify.insertAdjacentElement("afterend",readingPanel);}
 }
});
$("armyDailyForm").addEventListener("submit",async(event)=>{
 event.preventDefault();if(!currentUser||!approvedForToday||!approvedCertificateHash||approvedVotedHearts===null){message("armyDailyMessage","Primero verifica tu certificado de hoy.");return;}if(!Number.isSafeInteger(approvedVotedHearts)||approvedVotedHearts<=0){message("armyDailyMessage","La lectura del certificado no es válida. Vuelve a subir la imagen.");return;}
 try{if(!(await requireArmyCountryForCertificate())){message("armyDailyMessage","Selecciona tu país en Editar perfil > País antes de registrar el certificado.");return;}}catch(countryError){message("armyDailyMessage",countryError.message||"No se pudo comprobar tu país. Intenta de nuevo.");return;}
 if(approvedCertificateDate!==kstDate()){approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;$("armyDailyBlock").hidden=true;message("armyVerifyStatus","El día KST cambió. Sube el certificado correspondiente al nuevo día.","error");return;}
 $("armySubmitDaily").disabled=true;message("armyDailyMessage","Guardando registro…");
 try{
  if(resendLogId){const {data:updated,error}=await supabase.from("army_heart_daily_logs").update({certificate_sha256:approvedCertificateHash,voted_hearts:approvedVotedHearts,target_member:approvedTargetMember||"BTS"}).eq("id",resendLogId).eq("user_id",currentUser.id).eq("log_date",kstDate()).select("id").maybeSingle();if(error){if(error.code==="23505")throw new Error("Este certificado ya fue utilizado en otro registro.");throw error;}if(!updated)throw new Error("No se pudo actualizar el registro. Comprueba que siga siendo el día actual en KST.");resendLogId=null;resendVoterName=null;$("armyCertificateHeading").textContent="1 · Verifica tu certificado de Choeaedol";$("armySubmitDaily").textContent="Confirmar registro del certificado";await loadHistory();message("armyDailyMessage","¡Certificado corregido y reenviado! Se actualizó el mismo registro de tu cuenta.");}
  else{const {error}=await supabase.from("army_heart_daily_logs").insert({user_id:currentUser.id,log_date:kstDate(),friend_count:0,confirmed_all_friends:true,certificate_sha256:approvedCertificateHash,voted_hearts:approvedVotedHearts,voter_name:approvedVoterName,target_member:approvedTargetMember||"BTS"});if(error){if(error.code==="23505"){const detail=[error.message,error.details,error.hint].join(" ");if(detail.includes("army_heart_daily_logs_certificate_sha256_uidx"))throw new Error("Este certificado ya fue registrado. No se puede reutilizar, aunque se cambie el nombre del archivo.");throw new Error("Ya registraste tus corazones de hoy (KST).");}throw error;}await loadHistory();message("armyDailyMessage","¡Certificado registrado correctamente!");}
  approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;
  $("armyDailyBlock").hidden=true;$("armyCertificate").value="";$("armyVotedHeartsInput").value="0";
  message("armyVerifyStatus",resendLogId?"¡Certificado actualizado correctamente!":"¡Certificado registrado correctamente!","ok");
 }catch(e){message("armyDailyMessage",e.message||"No pudimos guardar el registro.");}
 finally{$("armySubmitDaily").disabled=false;}
});

async function getArmyCountryForMnet(){
 if(!currentUser)throw new Error("Inicia sesión para registrar tu certificado de Mnet Plus.");
 const {data:profile,error}=await supabase.from("army_profiles").select("country_code").eq("user_id",currentUser.id).maybeSingle();
 if(error)throw error;
 const countryCode=profile?.country_code||"";
 $("armyCountrySelect").value=countryCode;
 $("armyCountryCurrent").textContent=countryCode?"País seleccionado: "+(armyCountries.find(x=>x[0]===countryCode)?.[1]||countryCode):"País sin seleccionar.";
 return countryCode;
}
function extractMnetCertificateCandidates(read){
 const data=read?.data||{};
 const words=(data.blocks||[]).flatMap(block=>block.paragraphs||[]).flatMap(paragraph=>paragraph.lines||[]).flatMap(line=>line.words||[]);
 const candidates=[];
 words.forEach((word,index)=>{
  const symbols=(word.symbols||[]).filter(symbol=>/^[A-Z0-9]$/.test(String(symbol.text||"").toUpperCase()));
  let candidate="";
  if(symbols.length){
   candidate=symbols.map(symbol=>{
    const char=String(symbol.text).toUpperCase();
    const width=(symbol.bbox?.x1||0)-(symbol.bbox?.x0||0);
    const height=(symbol.bbox?.y1||0)-(symbol.bbox?.y0||0);
    const ratio=height>0?width/height:0;
    // En la fuente del certificado, el cero es angosto y la O mayúscula ancha.
    if(char==="O"&&ratio>0&&ratio<=0.80)return "0";
    if(char==="0"&&ratio>=0.86)return "O";
    return char;
   }).join("");
  }else{
   candidate=String(word.text||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  }
  if(candidate.length<10||candidate.length>24||!/[A-Z]/.test(candidate)||!/\d/.test(candidate))return;
  const previous=String(words[index-1]?.text||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  const score=Number(word.confidence||data.confidence||0)
   +(candidate.length===16?60:(candidate.length>=12&&candidate.length<=20?25:0))
   +(["NO","N0","N","M"].includes(previous)?25:0)
   +(/^\d{5}[A-Z]/.test(candidate)?15:0);
  candidates.push({candidate,score});
 });
 if(!candidates.length){
  for(const token of String(data.text||"").toUpperCase().match(/[A-Z0-9]{10,24}/g)||[]){
   if(/[A-Z]/.test(token)&&/\d/.test(token))candidates.push({candidate:token,score:Number(data.confidence||0)+(token.length===16?60:25)});
  }
 }
 return candidates;
}
document.querySelectorAll('input[name="armyMnetCategory"]').forEach(input=>{
 input.addEventListener("change",()=>{
  if(!approvedMnetCertificate||!input.checked)return;
  approvedMnetCertificate.category=input.value;
  $("armyMnetApprovedCategory").textContent=mnetCategoryLabel(input.value);
  message("armyMnetMessage","Categoría actualizada. Revisa el número antes de confirmar.");
 });
});
$("armyMnetGlobeCategory")?.addEventListener("change",()=>{
 renderMnetCountryTotals().catch(error=>console.warn("No se pudo actualizar el globo de Mnet Plus:",error));
});
$("armyMnetCertificate")?.addEventListener("change",async(event)=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 approvedMnetCertificate=null;$("armyMnetDailyBlock").hidden=true;
 const clear=()=>{input.value="";};
 const readingPanel=$("armyMnetReadingFields"),readingNumber=$("armyMnetReadingNumber");
 if(certificateOcrRunActive){message("armyMnetVerifyStatus","Ya hay una lectura en curso. Espera a que termine.","error");clear();return;}
 const category=document.querySelector('input[name="armyMnetCategory"]:checked')?.value||"";
 if(!category){message("armyMnetVerifyStatus","Elige primero la categoría del certificado de Mnet Plus.","error");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024){message("armyMnetVerifyStatus","Formato no admitido. Usa JPG, PNG o WEBP de máximo 8 MB.","error");clear();return;}
 let countryCode="";
 try{
  countryCode=await getArmyCountryForMnet();
  if(!countryCode){
   $("armyEditProfileForm").hidden=false;$("armyEditProfilePanel").hidden=false;$("armyHomePanel").hidden=true;
   $("armyEditProfileToggle").setAttribute("aria-expanded","true");
   message("armyMnetVerifyStatus","Antes de registrar tu certificado, selecciona tu país en Editar perfil > País. Guarda los cambios y vuelve a subir tu certificado.","error");
   $("armyCountrySelect").focus({preventScroll:true});clear();return;
  }
 }catch(countryError){
  message("armyMnetVerifyStatus",countryError.message||"No se pudo comprobar el país de tu perfil. Intenta de nuevo.","error");clear();return;
 }
 certificateOcrRunActive=true;input.disabled=true;
 if(readingPanel)readingPanel.hidden=false;
 if(readingNumber)readingNumber.textContent="Identificando…";
 message("armyMnetVerifyStatus","Leyendo solo el número inferior del certificado…");
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const certificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  if(Math.min(bitmap.width,bitmap.height)<250||Math.max(bitmap.width,bitmap.height)<350){bitmap.close?.();throw new Error("La imagen es demasiado pequeña para leer el certificado con fiabilidad. Usa una imagen completa y nítida.");}
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  const rotateForPortrait=sourceWidth>sourceHeight;
  const scale=Math.min(2,2200/Math.max(sourceWidth,sourceHeight));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round((rotateForPortrait?sourceHeight:sourceWidth)*scale));
  canvas.height=Math.max(1,Math.round((rotateForPortrait?sourceWidth:sourceHeight)*scale));
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw new Error("Tu navegador no pudo preparar la fotografía. Intenta con otro navegador.");
  if(rotateForPortrait){ctx.translate(canvas.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(source,0,0,canvas.height,canvas.width);}
  else ctx.drawImage(source,0,0,canvas.width,canvas.height);
  bitmap.close?.();

  await setCertificateOcrMode(7,"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789. ");
  const cropRatios=[[.04,.915,.62,.985],[.055,.922,.605,.982],[.02,.895,.72,.992],[.045,.918,.63,.982]];
  const candidateTotals=new Map();
  let best=null;
  for(const [x0Ratio,y0Ratio,x1Ratio,y1Ratio] of cropRatios){
   const x0=Math.max(0,Math.floor(canvas.width*x0Ratio)),y0=Math.max(0,Math.floor(canvas.height*y0Ratio));
   const x1=Math.min(canvas.width,Math.ceil(canvas.width*x1Ratio)),y1=Math.min(canvas.height,Math.ceil(canvas.height*y1Ratio));
   const sourceCropWidth=Math.max(1,x1-x0),sourceCropHeight=Math.max(1,y1-y0);
   const padding=24,targetWidth=1400;
   const targetHeight=Math.max(1,Math.round(sourceCropHeight*(targetWidth/sourceCropWidth)));
   const crop=document.createElement("canvas");
   crop.width=targetWidth+padding*2;crop.height=targetHeight+padding*2;
   const cropCtx=crop.getContext("2d",{willReadFrequently:true});
   if(!cropCtx)throw new Error("No se pudo preparar el número del certificado.");
   cropCtx.fillStyle="#fff";cropCtx.fillRect(0,0,crop.width,crop.height);
   cropCtx.imageSmoothingEnabled=true;cropCtx.imageSmoothingQuality="high";
   cropCtx.filter="grayscale(1) contrast(1.55) brightness(1.08)";
   cropCtx.drawImage(canvas,x0,y0,sourceCropWidth,sourceCropHeight,padding,padding,targetWidth,targetHeight);
   cropCtx.filter="none";
   const pixels=cropCtx.getImageData(0,0,crop.width,crop.height);
   for(let p=0;p<pixels.data.length;p+=4){
    const lum=.299*pixels.data[p]+.587*pixels.data[p+1]+.114*pixels.data[p+2];
    const value=lum>120?0:255;
    pixels.data[p]=value;pixels.data[p+1]=value;pixels.data[p+2]=value;
   }
   cropCtx.putImageData(pixels,0,0);
   const read=await recognizeCertificateImage(crop,30000);
   for(const item of extractMnetCertificateCandidates(read)){
    const previous=candidateTotals.get(item.candidate)||{candidate:item.candidate,count:0,score:0};
    previous.count++;previous.score=Math.max(previous.score,item.score);
    candidateTotals.set(item.candidate,previous);
   }
   best=[...candidateTotals.values()].sort((a,b)=>(b.count*35+b.score)-(a.count*35+a.score))[0]||null;
   if(best?.count>=2&&best.candidate.length===16)break;
  }
  if(!best)throw new Error("No pudimos leer el número inferior del certificado de Mnet Plus. Sube la imagen completa y nítida, donde se vea “No. …”.");
  approvedMnetCertificate={category,certificateNumber:best.candidate,certificateHash,countryCode};
  if(readingNumber)readingNumber.textContent="Completado";
  $("armyMnetApprovedCategory").textContent=mnetCategoryLabel(category);
  $("armyMnetApprovedNumber").textContent=best.candidate;
  $("armyMnetDailyBlock").hidden=false;
  message("armyMnetMessage","");
  message("armyMnetVerifyStatus","Número reconocido. Revisa la categoría y confirma el registro.","ok");
 }catch(error){
  approvedMnetCertificate=null;$("armyMnetDailyBlock").hidden=true;
  if(readingNumber)readingNumber.textContent="No se pudo identificar";
  message("armyMnetVerifyStatus",error.message||"No pudimos leer el certificado de Mnet Plus.","error");
 }finally{
  clear();input.disabled=false;certificateOcrRunActive=false;
 }
});
$("armyMnetForm")?.addEventListener("submit",async(event)=>{
 event.preventDefault();
 if(!currentUser||!approvedMnetCertificate){message("armyMnetMessage","Primero sube tu certificado de Mnet Plus.");return;}
 const approved=approvedMnetCertificate;
 $("armyMnetSubmit").disabled=true;message("armyMnetMessage","Guardando registro…");
 try{
  const countryCode=await getArmyCountryForMnet();
  if(!countryCode)throw new Error("Selecciona tu país en Editar perfil > País antes de registrar el certificado.");
  const {error}=await supabase.from("army_mnet_plus_certificates").insert({
   user_id:currentUser.id,
   category:approved.category,
   certificate_number:approved.certificateNumber,
   certificate_sha256:approved.certificateHash,
   country_code:countryCode,
   log_date:kstDate()
  });
  if(error){
   if(error.code==="23505")throw new Error("Este certificado de Mnet Plus ya fue registrado. No se puede reutilizar, aunque se cambie el nombre del archivo.");
   if(isMnetStorageMissing(error))throw new Error("El registro de Mnet Plus aún no está activado en la base de datos. El número se leyó correctamente, pero todavía no se guardó.");
   throw error;
  }
  approvedMnetCertificate=null;
  $("armyMnetDailyBlock").hidden=true;$("armyMnetCertificate").value="";
  message("armyMnetVerifyStatus","¡Certificado de Mnet Plus registrado correctamente!","ok");
  await loadMnetPlus();
 }catch(error){
  message("armyMnetMessage",error.message||"No pudimos guardar el registro de Mnet Plus.");
 }finally{
  $("armyMnetSubmit").disabled=false;
 }
});

fillCountryOptions();
const {data:{session}}=await supabase.auth.getSession();
if(session){try{await showSession(session);}catch(e){await supabase.auth.signOut();message("armyAuthMessage","No pudimos cargar tu perfil. Intenta iniciar sesión otra vez.");}}
