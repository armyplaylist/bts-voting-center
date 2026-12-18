import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const SUPABASE_URL = "https://kerhrpdrmxkffelufgbh.supabase.co";
const SUPABASE_KEY = "sb_publishable_YcuXmeEyELRoHV8AFdwi2A_AYfDDPKC";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (id) => document.getElementById(id);
const authBox=$("armyAuth"), dashboard=$("armyDashboard"), authForm=$("armyAuthForm");
let currentUser=null, currentUsername="", tesseractWorker=null, certificateOcrRunActive=false, approvedMnetCertificate=null, mnetStorageReady=true;
const armyCountries=[["AF","Afganistán"],["AL","Albania"],["DZ","Argelia"],["AD","Andorra"],["AO","Angola"],["AG","Antigua y Barbuda"],["AR","Argentina"],["AM","Armenia"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaiyán"],["BS","Bahamas"],["BH","Baréin"],["BD","Bangladés"],["BB","Barbados"],["BY","Bielorrusia"],["BE","Bélgica"],["BZ","Belice"],["BJ","Benín"],["BT","Bután"],["BO","Bolivia"],["BA","Bosnia y Herzegovina"],["BW","Botsuana"],["BR","Brasil"],["BN","Brunéi"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Camboya"],["CM","Camerún"],["CA","Canadá"],["CF","República Centroafricana"],["TD","Chad"],["CL","Chile"],["CN","China"],["CO","Colombia"],["KM","Comoras"],["CG","Congo"],["CD","República Democrática del Congo"],["CR","Costa Rica"],["CI","Costa de Marfil"],["HR","Croacia"],["CU","Cuba"],["CY","Chipre"],["CZ","Chequia"],["DK","Dinamarca"],["DJ","Yibuti"],["DM","Dominica"],["DO","República Dominicana"],["EC","Ecuador"],["EG","Egipto"],["SV","El Salvador"],["GQ","Guinea Ecuatorial"],["ER","Eritrea"],["EE","Estonia"],["SZ","Esuatini"],["ET","Etiopía"],["FJ","Fiyi"],["FI","Finlandia"],["FR","Francia"],["GA","Gabón"],["GM","Gambia"],["GE","Georgia"],["DE","Alemania"],["GH","Ghana"],["GR","Grecia"],["GD","Granada"],["GT","Guatemala"],["GN","Guinea"],["GW","Guinea-Bisáu"],["GY","Guyana"],["HT","Haití"],["HN","Honduras"],["HU","Hungría"],["IS","Islandia"],["IN","India"],["ID","Indonesia"],["IR","Irán"],["IQ","Irak"],["IE","Irlanda"],["IL","Israel"],["IT","Italia"],["JM","Jamaica"],["JP","Japón"],["JO","Jordania"],["KZ","Kazajistán"],["KE","Kenia"],["KI","Kiribati"],["KP","Corea del Norte"],["KR","Corea del Sur"],["KW","Kuwait"],["KG","Kirguistán"],["LA","Laos"],["LV","Letonia"],["LB","Líbano"],["LS","Lesoto"],["LR","Liberia"],["LY","Libia"],["LI","Liechtenstein"],["LT","Lituania"],["LU","Luxemburgo"],["MG","Madagascar"],["MW","Malaui"],["MY","Malasia"],["MV","Maldivas"],["ML","Malí"],["MT","Malta"],["MH","Islas Marshall"],["MR","Mauritania"],["MU","Mauricio"],["MX","México"],["FM","Micronesia"],["MD","Moldavia"],["MC","Mónaco"],["MN","Mongolia"],["ME","Montenegro"],["MA","Marruecos"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Países Bajos"],["NZ","Nueva Zelanda"],["NI","Nicaragua"],["NE","Níger"],["NG","Nigeria"],["MK","Macedonia del Norte"],["NO","Noruega"],["OM","Omán"],["PK","Pakistán"],["PW","Palaos"],["PA","Panamá"],["PG","Papúa Nueva Guinea"],["PY","Paraguay"],["PE","Perú"],["PH","Filipinas"],["PL","Polonia"],["PT","Portugal"],["QA","Catar"],["RO","Rumanía"],["RU","Rusia"],["RW","Ruanda"],["KN","San Cristóbal y Nieves"],["LC","Santa Lucía"],["VC","San Vicente y las Granadinas"],["WS","Samoa"],["SM","San Marino"],["ST","Santo Tomé y Príncipe"],["SA","Arabia Saudita"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leona"],["SG","Singapur"],["SK","Eslovaquia"],["SI","Eslovenia"],["SB","Islas Salomón"],["SO","Somalia"],["ZA","Sudáfrica"],["SS","Sudán del Sur"],["ES","España"],["LK","Sri Lanka"],["SD","Sudán"],["SR","Surinam"],["SE","Suecia"],["CH","Suiza"],["SY","Siria"],["TW","Taiwán"],["TJ","Tayikistán"],["TZ","Tanzania"],["TH","Tailandia"],["TL","Timor Oriental"],["TG","Togo"],["TO","Tonga"],["TT","Trinidad y Tobago"],["TN","Túnez"],["TR","Turquía"],["TM","Turkmenistán"],["TV","Tuvalu"],["UG","Uganda"],["UA","Ucrania"],["AE","Emiratos Árabes Unidos"],["GB","Reino Unido"],["US","Estados Unidos"],["UY","Uruguay"],["UZ","Uzbekistán"],["VU","Vanuatu"],["VA","Ciudad del Vaticano"],["VE","Venezuela"],["VN","Vietnam"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabue"],["XK","Kosovo"]];
const usernameEmail = (name) => "army_"+name.trim().toLowerCase()+"@accounts.invalid";
function kstDate(){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const part=type=>parts.find(x=>x.type===type)?.value||"";return part("year")+"-"+part("month")+"-"+part("day");}
function prettyKstDate(date){return new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",day:"numeric",month:"long",year:"numeric"}).format(new Date(date+"T12:00:00+09:00"));}
function message(id,text,type=""){const el=$(id);el.textContent=text;el.className=(el.id==="armyMnetVerifyStatus"?"army-verify-status":"army-message")+(type?" "+type:"");}
function setAuthMode(loading){$("armyLoginButton").disabled=loading;$("armySignupButton").disabled=loading;}

const MNET_CATEGORIES=[
 {id:"global_popular_artist",label:"GLOBAL POPULAR ARTIST"},
 {id:"hanteo_top_10",label:"HANTEO TOP 10"},
 {id:"forbes_korea_best_kpop_artist",label:"Forbes Korea Best K-POP Artist"}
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
}
function renderMnetWorldRanking(rows,unavailable=false){
 const list=$("armyMnetWorldRanking");if(!list)return;
 list.innerHTML="";
 const ranking=(rows||[]).slice(0,10);
 if(!ranking.length){
  const li=document.createElement("li");li.className="army-muted";
  li.textContent=unavailable?"Aún no está activado.":"Aún no hay registros.";
  list.append(li);return;
 }
 ranking.forEach((row,index)=>{
  const li=document.createElement("li");
  const name=document.createElement("span");name.className="army-mnet-ranking-name";
  name.textContent="#"+(index+1)+" "+(row.country_code?armyFlag(row.country_code)+" ":"")+"@"+(row.username||"ARMY");
  const count=document.createElement("span");count.className="army-mnet-ranking-count";
  count.textContent=Number(row.certificate_count||0).toLocaleString("es-MX")+" cert.";
  li.append(name,count);list.append(li);
 });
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
   if(!window.confirm("¿Eliminar este certificado de Mnet Plus? El ranking mundial se recalculará sin este registro."))return;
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
async function loadMnetPlus(){
 if(!currentUser)return;
 const [rankingResult,historyResult]=await Promise.allSettled([
  supabase.rpc("get_mnet_plus_world_ranking"),
  supabase.from("army_mnet_plus_certificates").select("id,category,certificate_number,country_code,log_date,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
 ]);
 const errors=[rankingResult,historyResult].flatMap(result=>{
  if(result.status==="rejected")return [result.reason];
  return result.value?.error?[result.value.error]:[];
 });
 mnetStorageReady=!errors.some(isMnetStorageMissing);
 if(errors.length&&mnetStorageReady)console.warn("No se pudo cargar todo Mnet Plus:",errors);
 renderMnetWorldRanking(rankingResult.status==="fulfilled"&&!rankingResult.value.error?rankingResult.value.data||[]:[],!mnetStorageReady);
 renderMnetHistory(historyResult.status==="fulfilled"&&!historyResult.value.error?historyResult.value.data||[]:[],!mnetStorageReady);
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
 $("armyHistory").innerHTML="";
 if(!(logs||[]).length)$("armyHistory").innerHTML='<p class="army-muted">Aún no hay certificados en tu historial.</p>';
 const makeHistoryRow=log=>{
  const row=document.createElement("div");row.className="army-history-item";
  const left=document.createElement("span");left.textContent=prettyKstDate(log.log_date)+(log.voter_name?" · @"+log.voter_name:"")+" · "+(log.target_member||"BTS");
  const right=document.createElement("strong");right.textContent=(log.voted_hearts||0).toLocaleString("es-MX")+" votos";
  row.append(left,right);
  if(log.log_date!==today){
   const actions=document.createElement("div");actions.className="army-history-actions";
   const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";remove.addEventListener("click",async()=>{
    if(!window.confirm("¿Eliminar este certificado del historial? Esta acción no se puede deshacer y los totales se recalcularán sin este registro."))return;
    remove.disabled=true;remove.textContent="Eliminando…";
    try{
     const {data:deleted,error}=await supabase.from("army_heart_daily_logs").delete().eq("id",log.id).eq("user_id",currentUser.id).select("id");
     if(error)throw error;if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza el historial e inténtalo de nuevo.");
     await loadHistory();
     try{await loadCountryMap();}catch(mapError){console.warn("No se pudo actualizar el ranking tras eliminar el certificado:",mapError);}
    }catch(error){remove.disabled=false;remove.textContent="Eliminar certificado";window.alert(error.message||"No se pudo eliminar el certificado.");}
   });actions.append(remove);row.append(actions);
  }
  return row;
 };
 for(const log of logs||[])$("armyHistory").append(makeHistoryRow(log));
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
 approvedMnetCertificate=null;
 $("armyWeeklyChart").innerHTML="";if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;if($("armyMnetCertificate"))$("armyMnetCertificate").value="";
 if(currentUser){
  Promise.allSettled([loadHistory(),loadCountryMap(),loadMnetPlus()]).then(results=>results.forEach(result=>{if(result.status==="rejected")console.warn("No se pudo actualizar el resumen diario KST:",result.reason);}));
 }
});
updateArmyDailyResetCountdown();
async function showSession(session){
 currentUser=session.user;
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
$("armyLogoutButton").addEventListener("click",async()=>{await supabase.auth.signOut();currentUser=null;currentUsername="";approvedMnetCertificate=null;if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;dashboard.hidden=true;authBox.hidden=false;message("armyAuthMessage","Has cerrado sesión.");});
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
