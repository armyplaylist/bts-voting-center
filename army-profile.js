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
let currentUser=null, currentUsername="", approvedForToday=false, approvedCertificateHash=null, approvedCertificateDate=null, approvedVotedHearts=null, approvedVoterName=null, approvedTargetMember=null, tesseractWorker=null, paddleOcrWorker=null, resendLogId=null, resendVoterName=null;
const armyCountries=[["AF","Afganistán"],["AL","Albania"],["DZ","Argelia"],["AD","Andorra"],["AO","Angola"],["AG","Antigua y Barbuda"],["AR","Argentina"],["AM","Armenia"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaiyán"],["BS","Bahamas"],["BH","Baréin"],["BD","Bangladés"],["BB","Barbados"],["BY","Bielorrusia"],["BE","Bélgica"],["BZ","Belice"],["BJ","Benín"],["BT","Bután"],["BO","Bolivia"],["BA","Bosnia y Herzegovina"],["BW","Botsuana"],["BR","Brasil"],["BN","Brunéi"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Camboya"],["CM","Camerún"],["CA","Canadá"],["CF","República Centroafricana"],["TD","Chad"],["CL","Chile"],["CN","China"],["CO","Colombia"],["KM","Comoras"],["CG","Congo"],["CD","República Democrática del Congo"],["CR","Costa Rica"],["CI","Costa de Marfil"],["HR","Croacia"],["CU","Cuba"],["CY","Chipre"],["CZ","Chequia"],["DK","Dinamarca"],["DJ","Yibuti"],["DM","Dominica"],["DO","República Dominicana"],["EC","Ecuador"],["EG","Egipto"],["SV","El Salvador"],["GQ","Guinea Ecuatorial"],["ER","Eritrea"],["EE","Estonia"],["SZ","Esuatini"],["ET","Etiopía"],["FJ","Fiyi"],["FI","Finlandia"],["FR","Francia"],["GA","Gabón"],["GM","Gambia"],["GE","Georgia"],["DE","Alemania"],["GH","Ghana"],["GR","Grecia"],["GD","Granada"],["GT","Guatemala"],["GN","Guinea"],["GW","Guinea-Bisáu"],["GY","Guyana"],["HT","Haití"],["HN","Honduras"],["HU","Hungría"],["IS","Islandia"],["IN","India"],["ID","Indonesia"],["IR","Irán"],["IQ","Irak"],["IE","Irlanda"],["IL","Israel"],["IT","Italia"],["JM","Jamaica"],["JP","Japón"],["JO","Jordania"],["KZ","Kazajistán"],["KE","Kenia"],["KI","Kiribati"],["KP","Corea del Norte"],["KR","Corea del Sur"],["KW","Kuwait"],["KG","Kirguistán"],["LA","Laos"],["LV","Letonia"],["LB","Líbano"],["LS","Lesoto"],["LR","Liberia"],["LY","Libia"],["LI","Liechtenstein"],["LT","Lituania"],["LU","Luxemburgo"],["MG","Madagascar"],["MW","Malaui"],["MY","Malasia"],["MV","Maldivas"],["ML","Malí"],["MT","Malta"],["MH","Islas Marshall"],["MR","Mauritania"],["MU","Mauricio"],["MX","México"],["FM","Micronesia"],["MD","Moldavia"],["MC","Mónaco"],["MN","Mongolia"],["ME","Montenegro"],["MA","Marruecos"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Países Bajos"],["NZ","Nueva Zelanda"],["NI","Nicaragua"],["NE","Níger"],["NG","Nigeria"],["MK","Macedonia del Norte"],["NO","Noruega"],["OM","Omán"],["PK","Pakistán"],["PW","Palaos"],["PA","Panamá"],["PG","Papúa Nueva Guinea"],["PY","Paraguay"],["PE","Perú"],["PH","Filipinas"],["PL","Polonia"],["PT","Portugal"],["QA","Catar"],["RO","Rumanía"],["RU","Rusia"],["RW","Ruanda"],["KN","San Cristóbal y Nieves"],["LC","Santa Lucía"],["VC","San Vicente y las Granadinas"],["WS","Samoa"],["SM","San Marino"],["ST","Santo Tomé y Príncipe"],["SA","Arabia Saudita"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leona"],["SG","Singapur"],["SK","Eslovaquia"],["SI","Eslovenia"],["SB","Islas Salomón"],["SO","Somalia"],["ZA","Sudáfrica"],["SS","Sudán del Sur"],["ES","España"],["LK","Sri Lanka"],["SD","Sudán"],["SR","Surinam"],["SE","Suecia"],["CH","Suiza"],["SY","Siria"],["TW","Taiwán"],["TJ","Tayikistán"],["TZ","Tanzania"],["TH","Tailandia"],["TL","Timor Oriental"],["TG","Togo"],["TO","Tonga"],["TT","Trinidad y Tobago"],["TN","Túnez"],["TR","Turquía"],["TM","Turkmenistán"],["TV","Tuvalu"],["UG","Uganda"],["UA","Ucrania"],["AE","Emiratos Árabes Unidos"],["GB","Reino Unido"],["US","Estados Unidos"],["UY","Uruguay"],["UZ","Uzbekistán"],["VU","Vanuatu"],["VA","Ciudad del Vaticano"],["VE","Venezuela"],["VN","Vietnam"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabue"],["XK","Kosovo"]];
const usernameEmail = (name) => "army_"+name.trim().toLowerCase()+"@accounts.invalid";
function kstDate(){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const part=type=>parts.find(x=>x.type===type)?.value||"";return part("year")+"-"+part("month")+"-"+part("day");}
function prettyKstDate(date){return new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",day:"numeric",month:"long",year:"numeric"}).format(new Date(date+"T12:00:00+09:00"));}
function message(id,text,type=""){const el=$(id);el.textContent=text;el.className=(el.id==="armyVerifyStatus"?"army-verify-status":"army-message")+(type?" "+type:"");}
function setAuthMode(loading){$("armyLoginButton").disabled=loading;$("armySignupButton").disabled=loading;}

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

let armyGlobeInstance=null, armyGlobeReady=false;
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
async function renderArmyGlobe(ranking){
 const armyRankingCodes=new Set(ranking.map(item=>item.code));
 const container=$("armyGlobe");if(!container)return;
 if(!armyGlobeReady){
  try{
   $("armyGlobeStatus").textContent="Cargando mapa 3D…";
   const [globeModule,worldResponse]=await Promise.all([
    import("https://esm.sh/globe.gl@2.45.0"),
    fetch("https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson")
   ]);
   if(!worldResponse.ok)throw new Error("No se pudo cargar la cartografía mundial.");
   const world=await worldResponse.json();
   const GlobeFactory=globeModule.default||globeModule;
   armyGlobeInstance=GlobeFactory()(container)
    .backgroundColor("#100d19")
    .showAtmosphere(true).atmosphereColor("#9c7ac0").atmosphereAltitude(0.18)
    .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-night.jpg")
    .polygonsData(world.features||[])
    .polygonAltitude(0.008)
    .polygonCapColor(feature=>{const code=feature.properties?.ISO_A2||feature.properties?.iso_a2;return armyRankingCodes.has(code)?"rgba(174,132,218,0.72)":"rgba(91,78,110,0.35)";})
    .polygonSideColor(()=>"rgba(80,65,100,0.18)")
    .polygonStrokeColor(()=>"rgba(205,185,225,0.45)")
    .polygonLabel(feature=>{const code=feature.properties?.ISO_A2||feature.properties?.iso_a2;const row=ranking.find(x=>x.code===code);return row?row.country:(feature.properties?.ADMIN||"");})
    .width(Math.max(280,container.clientWidth)).height(container.clientHeight||390);
   armyGlobeReady=true;
   $("armyGlobeStatus").textContent="Mapa mundial desbloqueado. Los países con participación aparecen resaltados.";
   setTimeout(()=>{if(armyGlobeInstance)armyGlobeInstance.width(Math.max(280,container.clientWidth));},120);
  }catch(error){$("armyGlobeStatus").textContent="No se pudo cargar la vista 3D en este momento. El ranking por país sigue disponible.";}
 }else if(armyGlobeInstance){
  armyGlobeInstance.polygonCapColor(feature=>{const code=feature.properties?.ISO_A2||feature.properties?.iso_a2;return armyRankingCodes.has(code)?"rgba(174,132,218,0.72)":"rgba(91,78,110,0.35)";});
 }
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
 approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;approvedVotedHearts=null;approvedVoterName=null;approvedTargetMember=null;resendLogId=null;resendVoterName=null;
 $("armyDailyBlock").hidden=true;$("armyCertificate").value="";$("armyWeeklyChart").innerHTML="";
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
$("armyLogoutButton").addEventListener("click",async()=>{await supabase.auth.signOut();currentUser=null;currentUsername="";approvedForToday=false;approvedCertificateHash=null;approvedCertificateDate=null;resendLogId=null;resendVoterName=null;dashboard.hidden=true;authBox.hidden=false;message("armyAuthMessage","Has cerrado sesión.");});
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
 try{if(!(await requireArmyCountryForCertificate())){clear();return;}}catch(countryError){message("armyVerifyStatus",countryError.message||"No se pudo comprobar el país de tu perfil. Intenta de nuevo.","error");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>8*1024*1024){message("armyVerifyStatus","Formato no admitido. Usa JPG, PNG o WEBP de máximo 8 MB.","error");clear();return;}
 message("armyVerifyStatus","Leyendo certificado…");
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const candidateCertificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  if(Math.min(bitmap.width,bitmap.height)<350||Math.max(bitmap.width,bitmap.height)<500){bitmap.close?.();throw new Error("La imagen es demasiado pequeña para leer el certificado con fiabilidad. Sube una imagen completa y nítida de al menos 350 × 500 px.");}
  if(!tesseractWorker){
   const mod=await import("https://cdn.jsdelivr.net/npm/tesseract.js@7/+esm");
   const createWorker=mod.createWorker||mod.default?.createWorker;
   if(typeof createWorker!=="function")throw new Error("No se pudo cargar el lector del certificado. Recarga la página e inténtalo de nuevo.");
   // El estado visible permanece estable durante la carga del motor y todas las pasadas OCR.
   // El progreso interno continúa ejecutándose; no se muestran porcentajes que reinician por cada región.
   tesseractWorker=await Promise.race([createWorker("eng",1),new Promise((_,reject)=>setTimeout(()=>reject(new Error("El motor OCR tardó demasiado en iniciar. Cierra y vuelve a abrir la página e inténtalo otra vez.")),60000))]);
  }
  // Normaliza orientación y mejora contraste en el propio navegador; la foto no se envía a un servidor OCR.
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  const rotateForPortrait=sourceWidth>sourceHeight;
  const scale=Math.min(2,2200/Math.max(sourceWidth,sourceHeight));
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round((rotateForPortrait?sourceHeight:sourceWidth)*scale));
  canvas.height=Math.max(1,Math.round((rotateForPortrait?sourceWidth:sourceHeight)*scale));
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw new Error("Tu navegador no pudo preparar la fotografía. Intenta con otro navegador.");
  // Prepara una copia en color y elimina los elementos rojos saturados (como el corazón
  // decorativo junto a la cifra) antes de pasar a escala de grises. Así no se confunden
  // con un dígito adicional al final del número.
  const colorCanvas=document.createElement("canvas");
  colorCanvas.width=canvas.width;colorCanvas.height=canvas.height;
  const colorCtx=colorCanvas.getContext("2d",{willReadFrequently:true});
  if(!colorCtx)throw new Error("No pudimos preparar los colores de la fotografía.");
  if(rotateForPortrait){colorCtx.translate(colorCanvas.width,0);colorCtx.rotate(Math.PI/2);colorCtx.drawImage(source,0,0,colorCanvas.height,colorCanvas.width);}
  else colorCtx.drawImage(source,0,0,colorCanvas.width,colorCanvas.height);
  const colorPixels=colorCtx.getImageData(0,0,colorCanvas.width,colorCanvas.height);
  for(let p=0;p<colorPixels.data.length;p+=4){
   const red=colorPixels.data[p],green=colorPixels.data[p+1],blue=colorPixels.data[p+2];
   if(red>115&&red>green*1.28&&red>blue*1.18&&green<190){
    colorPixels.data[p]=255;colorPixels.data[p+1]=255;colorPixels.data[p+2]=255;
   }
  }
  colorCtx.putImageData(colorPixels,0,0);
  ctx.filter="grayscale(1) contrast(1.25) brightness(1.04)";
  ctx.drawImage(colorCanvas,0,0);
  ctx.filter="none";
  // El certificado nuevo de Golden Disc tiene fondo oscuro con letras
  // claras: Tesseract espera texto oscuro sobre fondo claro, así que si
  // la imagen es mayormente oscura se invierten los colores antes del OCR.
  // Los certificados claros quedan intactos.
  let isDarkCertificate=false;
  try{
   const sample=ctx.getImageData(0,0,canvas.width,canvas.height);
   let luminanceSum=0, luminanceCount=0;
   for(let p=0;p<sample.data.length;p+=4*997){luminanceSum+=.299*sample.data[p]+.587*sample.data[p+1]+.114*sample.data[p+2];luminanceCount++;}
   const meanLuminance=luminanceSum/Math.max(1,luminanceCount);
   isDarkCertificate=meanLuminance<120;
   if(isDarkCertificate){
    for(let p=0;p<sample.data.length;p+=4){sample.data[p]=255-sample.data[p];sample.data[p+1]=255-sample.data[p+1];sample.data[p+2]=255-sample.data[p+2];}
    ctx.putImageData(sample,0,0);
   }
  }catch(invertError){console.warn("No se pudo invertir el certificado oscuro:",invertError);}
  bitmap.close?.();
  // Los certificados tienen varias filas alineadas; PSM 6 evita que el OCR
  // mezcle el corazón rojo decorativo con la cifra de votos.
  if(typeof tesseractWorker.setParameters==="function")await tesseractWorker.setParameters({tessedit_pageseg_mode:"6"});
  const recognizeWithTimeout=async(image,timeoutMs=60000)=>{
   try{return await Promise.race([tesseractWorker.recognize(image),new Promise((_,reject)=>setTimeout(()=>reject(new Error("La lectura OCR superó el tiempo límite. Prueba con una captura completa y nítida.")),timeoutMs))]);}
   catch(error){if(/tiempo límite/i.test(error?.message||"")){try{await tesseractWorker.terminate();}catch(_){}tesseractWorker=null;}throw error;}
  };
  let result,ocrText="";
  let goldenDiscFastPath=false;
  if(isDarkCertificate){
   // Golden Disc: lee solo el encabezado identificador y la franja inferior
   // que contiene BTS, usuario, fecha KST y corazones. Omite el período y el
   // resto del cartel para reducir píxeles y tiempo de OCR.
   const fastCanvas=document.createElement("canvas");
   const headerTop=Math.round(canvas.height*.16),headerBottom=Math.round(canvas.height*.38);
   const fieldsTop=Math.round(canvas.height*.57),fieldsBottom=Math.round(canvas.height*.91);
   fastCanvas.width=canvas.width;
   fastCanvas.height=Math.max(1,headerBottom-headerTop)+Math.max(1,fieldsBottom-fieldsTop);
   const fastCtx=fastCanvas.getContext("2d");
   if(!fastCtx)throw new Error("No pudimos preparar la lectura rápida del certificado.");
   fastCtx.drawImage(canvas,0,headerTop,canvas.width,headerBottom-headerTop,0,0,canvas.width,headerBottom-headerTop);
   fastCtx.drawImage(canvas,0,fieldsTop,canvas.width,fieldsBottom-fieldsTop,0,headerBottom-headerTop,canvas.width,fieldsBottom-fieldsTop);
   result=await recognizeWithTimeout(fastCanvas);
   ocrText=(result.data.text||"").trim();
   goldenDiscFastPath=/golden\s*disc\s*awards?/i.test(ocrText)&&/main\s*award/i.test(ocrText)&&/\bbts\b/i.test(ocrText);
   if(!goldenDiscFastPath){
    // Si no corresponde al Golden Disc, conserva intacto el lector anterior.
    result=await recognizeWithTimeout(canvas);
    ocrText=(result.data.text||"").trim();
   }
  }else{
   result=await tesseractWorker.recognize(canvas);
   ocrText=(result.data.text||"").trim();
  }
  // Primero intenta leer la imagen completa. Si las etiquetas o los datos no se
  // reconocen bien, hace una segunda pasada únicamente sobre el panel de datos.
  // Así admite tipografías y diseños distintos sin duplicar el tiempo en todos
  // los certificados.
  const extractCertificateFields=text=>{
   const lines=String(text||"").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
   const voterLabel=/v[o0]ter\s*name|nombre\s+del\s+votante/i;
   const heartLabel=/(?:v[o0]ted\s*hearts|corazones\s+votados)/i;
   let voterRaw="";
   for(let i=0;i<lines.length&&!voterRaw;i++){
    const match=voterLabel.exec(lines[i]);
    if(!match)continue;
    const sameLine=lines[i].slice(match.index+match[0].length).replace(/^\s*[:：-]?\s*/,"").trim();
    const nextLines=[sameLine,lines[i+1]||"",lines[i+2]||""];
    voterRaw=nextLines.find(value=>/@?[A-Za-z0-9][A-Za-z0-9_.-]{1,30}/.test(value)&&!/fecha|voting|date|corazones|hearts/i.test(value))||"";
   }
   let heartLabelFound=false,heartCountText="";
   for(let i=0;i<lines.length&&!heartLabelFound;i++){
    const windowText=lines.slice(i,i+3).join(" ");
    const label=heartLabel.exec(windowText);
    if(!label)continue;
    heartLabelFound=true;
    const after=windowText.slice(label.index+label[0].length).replace(/^\s*[:=–\-|│]?\s*/,"").replace(/[♥❤]/g,"").trim();
    const number=after.match(/\b\d[\d.,\s\u00a0]*\b/);
    if(number)heartCountText=number[0].trim();
   }
   const digits=String(heartCountText||"").replace(/[.,\s\u00a0]/g,"");
   const count=/^\d+$/.test(digits)?Number(digits):NaN;
   const nameMatch=voterRaw.match(/@?([A-Za-z0-9][A-Za-z0-9_.-]{1,30})/);
   return {lines,voterRaw,certificateVoterName:nameMatch?nameMatch[1].trim():null,heartLabelFound,certificateVotedHearts:count};
  };
  let parsedFields=extractCertificateFields(ocrText);
  // Golden Disc: una segunda pasada sobre toda la zona de datos, en vez de tres recortes.
  if(goldenDiscFastPath){
   try{
    const x0=Math.floor(canvas.width*.08),x1=Math.ceil(canvas.width*.94);
    const y0=Math.floor(canvas.height*.665),y1=Math.ceil(canvas.height*.915);
    const sw=Math.max(1,x1-x0),sh=Math.max(1,y1-y0),factor=Math.min(3,2400/sw,1000/sh);
    const fieldsCanvas=document.createElement("canvas");
    fieldsCanvas.width=Math.max(1,Math.round(sw*factor));fieldsCanvas.height=Math.max(1,Math.round(sh*factor));
    const fieldsCtx=fieldsCanvas.getContext("2d");
    if(!fieldsCtx)throw new Error("No se pudo preparar la zona de datos.");
    fieldsCtx.imageSmoothingEnabled=true;fieldsCtx.imageSmoothingQuality="high";
    fieldsCtx.filter="grayscale(1) contrast(1.55) brightness(1.1)";
    fieldsCtx.drawImage(canvas,x0,y0,sw,sh,0,0,fieldsCanvas.width,fieldsCanvas.height);fieldsCtx.filter="none";
    await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÓÚÜÑáéíóúüñ0123456789@._-()♥❤:| "});
    const fieldsResult=await recognizeWithTimeout(fieldsCanvas,45000);
    const fieldsText=String(fieldsResult.data?.text||"").trim();
    if(fieldsText){
     ocrText+="\n"+fieldsText;
     const fieldLines=fieldsText.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
     const btsIndex=fieldLines.findIndex(line=>/\bbts\b/i.test(line));
     const dateIndex=btsIndex>=0?fieldLines.findIndex((line,index)=>index>btsIndex&&/(?:kst|20\d{2}|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i.test(line)):-1;
     const nameLine=btsIndex>=0?fieldLines.slice(btsIndex+1,dateIndex>btsIndex?dateIndex:Math.min(fieldLines.length,btsIndex+4)).find(line=>{
      const token=line.replace(/^@/,"").trim();
      return /^[A-Za-z0-9][A-Za-z0-9_.-]{2,30}$/.test(token)&&!["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"].includes(token.toUpperCase());
     }):"";
     if(nameLine){const candidate=nameLine.replace(/^@/,"").trim();parsedFields.voterRaw=candidate;parsedFields.certificateVoterName=candidate;}
     const fieldParsed=extractCertificateFields(fieldsText);
     if(fieldParsed.heartLabelFound&&Number.isSafeInteger(fieldParsed.certificateVotedHearts)){
      parsedFields.heartLabelFound=true;parsedFields.certificateVotedHearts=fieldParsed.certificateVotedHearts;
     }else{
      const heartLine=fieldLines.findIndex(line=>/corazones\s+votados|v[o0]ted\s*hearts/i.test(line));
      const heartContext=heartLine>=0?fieldLines.slice(heartLine,heartLine+3).join(" "):"";
      const numeric=(heartContext.replace(/[♥❤]/g,"").match(/\b\d[\d.,\s\u00a0]*\b/g)||[]).map(v=>v.replace(/[.,\s\u00a0]/g,"")).filter(v=>/^\d+$/.test(v)).pop();
      if(numeric&&Number.isSafeInteger(Number(numeric))&&Number(numeric)>0){parsedFields.heartLabelFound=true;parsedFields.certificateVotedHearts=Number(numeric);}
     }
     parsedFields.lines=ocrText.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    }
   }catch(gdaFieldsError){console.warn("No se pudo leer la zona de datos del certificado Golden Disc:",gdaFieldsError);}
   finally{await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});}
  }
   if(goldenDiscFastPath){
   // En Golden Disc el usuario aparece inmediatamente debajo de BTS, sin etiqueta.
   const fastLines=String(ocrText||"").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
   const btsIndex=fastLines.findIndex(line=>/\bbts\b/i.test(line));
   const dateIndex=btsIndex>=0?fastLines.findIndex((line,index)=>index>btsIndex&&/(?:kst|20\d{2}[.\-/ ]\d{1,2}[.\-/ ]\d{1,2}|\d{1,2}\s+(?:de\s+)?(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre))/i.test(line)):-1;
   const usernameLine=btsIndex>=0?fastLines.slice(btsIndex+1,dateIndex>btsIndex?dateIndex:Math.min(fastLines.length,btsIndex+5)).find(line=>{
    const token=line.replace(/^@/,"").trim();
    return /^[A-Za-z0-9][A-Za-z0-9_.-]{1,30}$/.test(token)&&!["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"].includes(token.toUpperCase())&&!/^20\d{2}$/.test(token);
   }):null;
   if(usernameLine){
    parsedFields.voterRaw=usernameLine.replace(/^@/,"").trim();
    parsedFields.certificateVoterName=parsedFields.voterRaw;
   }
  }
  // Respaldo para certificados CHOEAEDOL con el nombre alineado a la derecha
  // de la etiqueta "Voter Name" (diseño pastel/filas). No acepta nombres manuales.
  if(!parsedFields.certificateVoterName&&!goldenDiscFastPath){
   try{
    const words=result.data?.words||[];
    const voterWord=words.find(word=>/^(?:v[o0]ter|voter)$/i.test(String(word.text||"").trim())&&word.bbox);
    const nameWord=voterWord&&words.find(word=>/^(?:n[a4]me|name)$/i.test(String(word.text||"").trim())&&word.bbox&&word.block_num===voterWord.block_num&&word.par_num===voterWord.par_num&&word.line_num===voterWord.line_num);
    const labelBox=voterWord?.bbox&&nameWord?.bbox?{
     x0:Math.min(voterWord.bbox.x0,nameWord.bbox.x0),
     x1:Math.max(voterWord.bbox.x1,nameWord.bbox.x1),
     y0:Math.min(voterWord.bbox.y0,nameWord.bbox.y0),
     y1:Math.max(voterWord.bbox.y1,nameWord.bbox.y1)
    }:voterWord?.bbox;
    if(labelBox){
     const lineHeight=Math.max(18,labelBox.y1-labelBox.y0);
     const x0=Math.max(0,Math.floor(Math.max(labelBox.x1+8,canvas.width*.48)));
     const y0=Math.max(0,Math.floor(labelBox.y0-lineHeight*.45));
     const y1=Math.min(canvas.height,Math.ceil(labelBox.y1+lineHeight*1.65));
     if(canvas.width-x0>30&&y1-y0>8){
      const nameCanvas=document.createElement("canvas");
      const scale=Math.min(5,1800/(canvas.width-x0),400/(y1-y0));
      nameCanvas.width=Math.max(1,Math.round((canvas.width-x0)*scale));
      nameCanvas.height=Math.max(1,Math.round((y1-y0)*scale));
      const nameCtx=nameCanvas.getContext("2d");
      if(nameCtx){
       nameCtx.imageSmoothingEnabled=true;nameCtx.imageSmoothingQuality="high";
       nameCtx.filter="grayscale(1) contrast(1.65) brightness(1.12)";
       nameCtx.drawImage(canvas,x0,y0,canvas.width-x0,y1-y0,0,0,nameCanvas.width,nameCanvas.height);
       nameCtx.filter="none";
       await tesseractWorker.setParameters({tessedit_pageseg_mode:"7",tessedit_char_whitelist:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-"});
       const nameResult=await recognizeWithTimeout(nameCanvas,30000);
       const candidate=(nameResult.data.text||"").trim().match(/@?[A-Za-z0-9][A-Za-z0-9_.-]{1,30}/)?.[0]?.replace(/^@/,"").replace(/[._-]+$/,"");
       if(candidate){
        parsedFields.voterRaw=candidate;
        parsedFields.certificateVoterName=candidate;
       }
      }
     }
    }
   }catch(nameOcrError){console.warn("No se pudo completar la lectura guiada del usuario:",nameOcrError);}
   finally{
    if(typeof tesseractWorker.setParameters==="function")
     await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});
   }
  }
  // Segunda lectura aislada de la línea "Voted Hearts": reconoce únicamente
  // dígitos para que el corazón decorativo no se adhiera a la cifra (p. ej. 511♥).
  try{
   const words=goldenDiscFastPath?[]:(result.data?.words||[]);
   const labelWord=words.find(word=>/v[o0]ted|heart|corazones|votados/i.test(word.text||""));
   if(labelWord?.bbox&&typeof tesseractWorker.setParameters==="function"){
    const sameLine=words.filter(word=>
     word.block_num===labelWord.block_num&&word.par_num===labelWord.par_num&&word.line_num===labelWord.line_num&&word.bbox
    );
    const y0=Math.max(0,Math.floor(Math.min(...sameLine.map(word=>word.bbox.y0))-8));
    const y1=Math.min(canvas.height,Math.ceil(Math.max(...sameLine.map(word=>word.bbox.y1))+Math.max(12,(labelWord.bbox.y1-labelWord.bbox.y0)*0.8)));
    if(y1>y0){
     const numberCanvas=document.createElement("canvas");
     numberCanvas.width=canvas.width;
     numberCanvas.height=y1-y0;
     const numberCtx=numberCanvas.getContext("2d");
     if(numberCtx){
      numberCtx.drawImage(canvas,0,y0,canvas.width,y1-y0,0,0,canvas.width,y1-y0);
      await tesseractWorker.setParameters({tessedit_pageseg_mode:"7",tessedit_char_whitelist:"0123456789"});
      const numberResult=await recognizeWithTimeout(numberCanvas,30000);
      const numericCandidates=(numberResult.data.text||"").match(/\d{2,}/g)||[];
      const isolatedNumber=numericCandidates.sort((a,b)=>b.length-a.length)[0];
      if(isolatedNumber){
       const isolatedCount=Number(isolatedNumber);
       if(Number.isSafeInteger(isolatedCount)&&isolatedCount>0&&
          (!Number.isSafeInteger(parsedFields.certificateVotedHearts)||isolatedNumber.length>=String(parsedFields.certificateVotedHearts).length)){
        parsedFields.certificateVotedHearts=isolatedCount;
        parsedFields.heartLabelFound=true;
       }
      }
     }
    }
   }
  }catch(_){}
  finally{
   if(typeof tesseractWorker.setParameters==="function"){
    await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});
   }
  }
  if(!goldenDiscFastPath&&(!parsedFields.certificateVoterName||!parsedFields.heartLabelFound||!Number.isSafeInteger(parsedFields.certificateVotedHearts))){
   const cropTop=Math.round(canvas.height*.43),cropBottom=Math.round(canvas.height*.80);
   const cropWidth=canvas.width,cropHeight=Math.max(1,cropBottom-cropTop);
   const cropScale=Math.min(2,2800/cropWidth);
   const cropCanvas=document.createElement("canvas");
   cropCanvas.width=Math.max(1,Math.round(cropWidth*cropScale));
   cropCanvas.height=Math.max(1,Math.round(cropHeight*cropScale));
   const cropCtx=cropCanvas.getContext("2d",{willReadFrequently:true});
   if(cropCtx){
    cropCtx.filter="grayscale(1) contrast(1.5) brightness(1.08)";
    cropCtx.drawImage(canvas,0,cropTop,cropWidth,cropHeight,0,0,cropCanvas.width,cropCanvas.height);
    cropCtx.filter="none";
    const cropPixels=cropCtx.getImageData(0,0,cropCanvas.width,cropCanvas.height);
    for(let p=0;p<cropPixels.data.length;p+=4){
     const luminance=.299*cropPixels.data[p]+.587*cropPixels.data[p+1]+.114*cropPixels.data[p+2];
     const value=luminance>178?255:Math.max(0,luminance-12);
     cropPixels.data[p]=value;cropPixels.data[p+1]=value;cropPixels.data[p+2]=value;
    }
    cropCtx.putImageData(cropPixels,0,0);
    const fallbackResult=await recognizeWithTimeout(cropCanvas);
    const fallbackText=(fallbackResult.data.text||"").trim();
    if(fallbackText){
     const fallbackFields=extractCertificateFields(fallbackText);
     ocrText+="\n"+fallbackText;
     if(fallbackFields.certificateVoterName)parsedFields.certificateVoterName=fallbackFields.certificateVoterName;
     if(fallbackFields.voterRaw)parsedFields.voterRaw=fallbackFields.voterRaw;
     if(fallbackFields.heartLabelFound)parsedFields.heartLabelFound=true;
     if(Number.isSafeInteger(fallbackFields.certificateVotedHearts))parsedFields.certificateVotedHearts=fallbackFields.certificateVotedHearts;
     parsedFields.lines=ocrText.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
    }
   }
  }
  // Segundo lector gratuito con IA local: solo se inicializa si Tesseract no reconoce el usuario.
  // PaddleOCR.js ejecuta PP-OCRv5 en el navegador; la fotografía no se envía a una API.
  if(!goldenDiscFastPath&&!parsedFields.certificateVoterName){
   try{
    if(!paddleOcrWorker){
     const paddleModule=await import("https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm");
     const PaddleOCR=paddleModule.PaddleOCR||paddleModule.default?.PaddleOCR;
     if(typeof PaddleOCR?.create!=="function")throw new Error("No se pudo cargar PaddleOCR.js.");
     paddleOcrWorker=await PaddleOCR.create({
      lang:"en",
      ocrVersion:"PP-OCRv5",
      ortOptions:{backend:"wasm",numThreads:1}
     });
    }
    const paddleResults=await paddleOcrWorker.predict(canvas);
    const paddleItems=paddleResults?.[0]?.items||[];
    const paddleText=paddleItems.map(item=>String(item.text||"").trim()).filter(Boolean).join("\n");
    if(paddleText){
     const paddleFields=extractCertificateFields(paddleText);
     let paddleUsername=paddleFields.certificateVoterName,paddleVoterRaw=paddleFields.voterRaw;
     if(goldenDiscFastPath){
      const paddleLines=paddleText.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
      const btsIndex=paddleLines.findIndex(line=>/\bbts\b/i.test(line));
      const dateIndex=btsIndex>=0?paddleLines.findIndex((line,index)=>index>btsIndex&&/(?:kst|20\d{2}|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre)/i.test(line)):-1;
      const possible=btsIndex>=0?paddleLines.slice(btsIndex+1,dateIndex>btsIndex?dateIndex:Math.min(paddleLines.length,btsIndex+4)).find(line=>{
       const token=line.replace(/^@/,"").trim();
       return /^[A-Za-z0-9][A-Za-z0-9_.-]{1,30}$/.test(token)&&!["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"].includes(token.toUpperCase());
      }):"";
      if(possible){paddleVoterRaw=possible.replace(/^@/,"").trim();paddleUsername=paddleVoterRaw;}
     }
     const nameEvidence=paddleItems.find(item=>paddleVoterRaw&&String(item.text||"").toLowerCase().includes(paddleVoterRaw.toLowerCase()));
     const confidence=Number(nameEvidence?.score??0);
     if(paddleUsername&&confidence>=0.45){
      parsedFields.voterRaw=paddleVoterRaw;parsedFields.certificateVoterName=paddleUsername;
      ocrText+="\n"+paddleText;
      parsedFields.lines=ocrText.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
     }
    }
   }catch(paddleError){
    console.warn("El segundo lector PaddleOCR no pudo completar la lectura:",paddleError);
   }
  }
  // Respaldo específico para el certificado pastel: el nombre está en el extremo derecho
  // de la primera fila y puede quedar separado de "Voter Name" en el OCR general.
  // La región se calcula proporcionalmente para soportar fotos con distintas resoluciones.
  if(!parsedFields.certificateVoterName){
   try{
    const x0=Math.floor(canvas.width*.80),x1=Math.floor(canvas.width*.99);
    const y0=Math.floor(canvas.height*.575),y1=Math.floor(canvas.height*.615);
    const nameRowCanvas=document.createElement("canvas");
    nameRowCanvas.width=Math.max(1,(x1-x0)*3);
    nameRowCanvas.height=Math.max(1,(y1-y0)*3);
    const rowCtx=nameRowCanvas.getContext("2d");
    if(rowCtx){
     rowCtx.imageSmoothingEnabled=true;
     rowCtx.imageSmoothingQuality="high";
     rowCtx.filter="grayscale(1) contrast(1.8) brightness(1.12)";
     rowCtx.drawImage(canvas,x0,y0,x1-x0,y1-y0,0,0,nameRowCanvas.width,nameRowCanvas.height);
     rowCtx.filter="none";
     await tesseractWorker.setParameters({tessedit_pageseg_mode:"7",tessedit_char_whitelist:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@._-"});
     const rowResult=await tesseractWorker.recognize(nameRowCanvas);
     const rowText=String(rowResult.data?.text||"").trim();
     const rowCandidate=rowText.match(/@?[A-Za-z0-9][A-Za-z0-9_.-]{1,30}/)?.[0]?.replace(/^@/,"");
     if(rowCandidate&&Number(rowResult.data?.confidence??0)>=35){
      parsedFields.voterRaw=rowCandidate;
      parsedFields.certificateVoterName=rowCandidate;
      ocrText+="\\n"+rowText;
      parsedFields.lines=ocrText.split(/\\r?\\n/).map(line=>line.trim()).filter(Boolean);
     }
    }
   }catch(rowOcrError){
    console.warn("No se pudo leer la fila derecha del certificado pastel:",rowOcrError);
   }finally{
    if(typeof tesseractWorker.setParameters==="function")
     await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});
   }
  }
  const ocrLines=parsedFields.lines;
  const fullOcrLines=String(ocrText||"").split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const isGoldenDiscMainAward=/golden\s*disc\s*awards?/i.test(ocrText)&&/main\s*award/i.test(ocrText)&&/\bbts\b/i.test(ocrText);
  // Desde diciembre de 2026 solo se admite el certificado nuevo 41st Golden Disc Awards · Main Award · BTS.
  // Los formatos CHOEAEDOL anteriores se rechazan antes de intentar sus lectores heredados.
  if(!isGoldenDiscMainAward)throw new Error("Formato de certificado no admitido. Desde ahora solo se acepta el nuevo certificado 41st Golden Disc Awards · Main Award de BTS.");
  if(isGoldenDiscMainAward){
   // En este diseño el usuario aparece como una línea independiente debajo de BTS.
   const btsLineIndex=fullOcrLines.findIndex(line=>/\bbts\b/i.test(line));
   const dateLineAfterBts=btsLineIndex>=0?fullOcrLines.findIndex((line,index)=>index>btsLineIndex&&/(?:kst|20\d{2}[.\-/ ]\d{1,2}[.\-/ ]\d{1,2}|\d{1,2}\s+(?:de\s+)?(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre))/i.test(line)):-1;
   const candidateEnd=dateLineAfterBts>=0?dateLineAfterBts:Math.min(fullOcrLines.length,btsLineIndex+5);
   const candidateLines=btsLineIndex>=0?fullOcrLines.slice(btsLineIndex+1,Math.min(candidateEnd,btsLineIndex+6)):[];
   const excluded=new Set(["BTS","MAIN","AWARD","GOLDEN","DISC","KST","CHOEAEDOL"]);
   const usernameLine=candidateLines.find(line=>{
    const token=line.replace(/^@/,"").trim();
    return /^[A-Za-z0-9][A-Za-z0-9_.-]{1,30}$/.test(token)&&!excluded.has(token.toUpperCase())&&!/^20\d{2}$/.test(token);
   });
   if(usernameLine){
    const candidate=usernameLine.replace(/^@/,"").trim();
    parsedFields.voterRaw=candidate;
    parsedFields.certificateVoterName=candidate;
   }
   parsedFields.lines=fullOcrLines;
  }
  const voterRaw=parsedFields.voterRaw;
  const certificateVoterName=parsedFields.certificateVoterName;
  const heartLabelFound=parsedFields.heartLabelFound;
  const certificateVotedHearts=parsedFields.certificateVotedHearts;
  if(!certificateVoterName)throw new Error("No pudimos identificar el usuario del certificado. Comprueba que el nombre de Choeaedol esté visible y vuelve a intentarlo.");
  if(!heartLabelFound||!Number.isSafeInteger(certificateVotedHearts)||certificateVotedHearts<=0)throw new Error("No pudimos leer con seguridad la cifra junto a “Corazones votados / Voted Hearts”. No se registró ningún voto. Intenta con una captura completa y nítida.");

  // Este formato corresponde exclusivamente al grupo BTS; no se detectan miembros individuales.
  const certificateTargetMember="BTS";
  if(!Number.isSafeInteger(certificateVotedHearts)||certificateVotedHearts<0)throw new Error("No pudimos reconocer automáticamente la cantidad exacta de “Voted Hearts”. No se guardó ningún voto.");

  const months={january:"01",jan:"01",february:"02",feb:"02",march:"03",mar:"03",april:"04",apr:"04",may:"05",june:"06",jun:"06",july:"07",jul:"07",august:"08",aug:"08",september:"09",sep:"09",sept:"09",october:"10",oct:"10",november:"11",nov:"11",december:"12",dec:"12",enero:"01",ene:"01",febrero:"02",marzo:"03",abril:"04",mayo:"05",junio:"06",julio:"07",agosto:"08",septiembre:"09",setiembre:"09",octubre:"10",noviembre:"11",diciembre:"12"};
  let certDate=null;
  // Lee la fecha junto a su etiqueta y tolera saltos de línea típicos del OCR de iPhone.
  // La comparación final sigue usando exclusivamente el día de Corea (KST).
  const dateLineIndex=ocrLines.findIndex(line=>/v[o0]ting[\s:._-]*d[a4]te|fecha[\s:._-]*(?:de[\s_-]*)?votaci[oó0]n|\bfecha\b|v[o0]ting/i.test(line));
  const dateContext=dateLineIndex>=0?ocrLines.slice(dateLineIndex,dateLineIndex+7).join(" "):ocrText;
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
  // El certificado nuevo de Golden Disc trae el período de votación
  // ("2026.12.08 ~ 2027.01.03") y la fecha del voto como línea suelta
  // ("8 de diciembre de 2026 (KST)"): la fecha con mes escrito es la
  // del voto y tiene prioridad sobre cualquier fecha numérica del período.
  const parseNamedMonthDate=value=>{
   const normalized=normalizeDateText(value);
   const named=new RegExp("\\b("+monthNames+")\\s+(\\d{1,2})\\s+(20\\d{2})\\b|\\b(\\d{1,2})\\s+(?:de\\s+)?("+monthNames+")(?:\\s+de)?\\s+(20\\d{2})\\b","i").exec(normalized);
   if(!named)return null;
   const monthName=named[1]||named[5];
   const month=Number(months[monthName]||({abr:"04",ago:"08",dic:"12",janeiro:"01",fevereiro:"02",marco:"03",maio:"05",junho:"06",julho:"07",setembro:"09",outubro:"10",dezembro:"12"}[monthName]));
   const day=Number(named[2]||named[4]),year=Number(named[3]||named[6]);
   return month&&validDateParts(year,month,day)?formatDate(year,month,day):null;
  };
  const ocrTextWithoutPeriod=String(ocrText||"").split(/\r?\n/).filter(line=>!/per[ií]odo|period/i.test(line)).join("\n");
  // Lectura de fecha guiada por la posición real de la etiqueta detectada
  // en la primera pasada. Evita depender de coordenadas fijas entre capturas
  // Android/iOS, resoluciones y proporciones distintas del certificado.
  let dedicatedDateText="";
  if(goldenDiscFastPath){dedicatedDateText=ocrText;}else{
  try{
   const dateWords=result.data?.words||[];
   const dateLabelWords=dateWords.filter(word=>/^(v[o0]ting|d[a4]te|fecha|votaci[oó0]n)$/i.test(String(word.text||"").trim())&&!dateWords.some(other=>other.block_num===word.block_num&&other.par_num===word.par_num&&other.line_num===word.line_num&&/per[ií]odo|period/i.test(String(other.text||""))));
   if(dateLabelWords.length){
    const label=dateLabelWords.sort((a,b)=>(a.bbox?.y0||0)-(b.bbox?.y0||0))[0];
    const box=label.bbox;
    if(box){
     const lineHeight=Math.max(18,box.y1-box.y0);
     const x0=Math.max(0,Math.floor(box.x0-canvas.width*.025));
     const y0=Math.max(0,Math.floor(box.y0-lineHeight*.65));
     const x1=canvas.width;
     const y1=Math.min(canvas.height,Math.ceil(box.y1+lineHeight*4.2));
     const cropWidth=Math.max(1,x1-x0),cropHeight=Math.max(1,y1-y0);
     const scaleDate=Math.min(4,3200/cropWidth,1200/cropHeight);
     const dateCanvas=document.createElement("canvas");
     dateCanvas.width=Math.max(1,Math.round(cropWidth*scaleDate));
     dateCanvas.height=Math.max(1,Math.round(cropHeight*scaleDate));
     const dateCtx=dateCanvas.getContext("2d",{willReadFrequently:true});
     if(dateCtx){
      dateCtx.imageSmoothingEnabled=true;dateCtx.imageSmoothingQuality="high";
      dateCtx.filter="grayscale(1) contrast(1.4) brightness(1.08)";
      dateCtx.drawImage(canvas,x0,y0,cropWidth,cropHeight,0,0,dateCanvas.width,dateCanvas.height);
      dateCtx.filter="none";
      await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÓÚÜÑáéíóúüñ0123456789() -"});
      const guidedResult=await tesseractWorker.recognize(dateCanvas);
      dedicatedDateText=(guidedResult.data.text||"").trim();
      if(!parseCertificateDate(dedicatedDateText)){
       await tesseractWorker.setParameters({tessedit_pageseg_mode:"11",tessedit_char_whitelist:""});
       const sparseResult=await tesseractWorker.recognize(dateCanvas);
       dedicatedDateText+="\\n"+(sparseResult.data.text||"").trim();
      }
     }
    }
   }
  }catch(dateOcrError){console.warn("No se pudo completar la lectura guiada de la fecha:",dateOcrError);}
  finally{
   if(typeof tesseractWorker.setParameters==="function")
    await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});
  }
  }
  // Respaldo independiente: la lectura guiada anterior depende de que Tesseract
  // detecte la etiqueta. Esta pasada busca texto disperso en el panel derecho y
  // en la imagen completa, incluso cuando la etiqueta está ausente o mal leída.
  let sparseDateText="";
  if(!goldenDiscFastPath){
  try{
   const regions=[
    {x:Math.floor(canvas.width*.38),y:Math.floor(canvas.height*.28),w:Math.ceil(canvas.width*.60),h:Math.ceil(canvas.height*.58)},
    {x:0,y:0,w:canvas.width,h:canvas.height}
   ];
   await tesseractWorker.setParameters({tessedit_pageseg_mode:"11",tessedit_char_whitelist:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzÁÉÍÓÚÜÑáéíóúüñ0123456789年年月日() -"});
   for(const region of regions){
    const scale=Math.min(3,3200/region.w,1800/region.h);
    const passCanvas=document.createElement("canvas");
    passCanvas.width=Math.max(1,Math.round(region.w*scale));
    passCanvas.height=Math.max(1,Math.round(region.h*scale));
    const passCtx=passCanvas.getContext("2d",{willReadFrequently:true});
    if(!passCtx)continue;
    passCtx.imageSmoothingEnabled=true;passCtx.imageSmoothingQuality="high";
    passCtx.filter="grayscale(1) contrast(1.55) brightness(1.12)";
    passCtx.drawImage(canvas,region.x,region.y,region.w,region.h,0,0,passCanvas.width,passCanvas.height);
    passCtx.filter="none";
    const passResult=await tesseractWorker.recognize(passCanvas);
    const passText=(passResult.data.text||"").trim();
    if(passText)sparseDateText+="\\n"+passText;
    if(parseCertificateDate(passText))break;
   }
  }catch(sparseDateError){console.warn("Falló la pasada OCR adicional de fecha:",sparseDateError);}
  finally{
   if(typeof tesseractWorker.setParameters==="function")
    await tesseractWorker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:""});
  }
  }
  // Prioriza cualquier lectura de fecha; mantiene como último respaldo el texto general.
  certDate=parseNamedMonthDate(dedicatedDateText)||parseNamedMonthDate(sparseDateText)||parseNamedMonthDate(dateContext)||parseNamedMonthDate(ocrText)||parseCertificateDate(dedicatedDateText)||parseCertificateDate(sparseDateText)||parseCertificateDate(dateContext)||parseCertificateDate(ocrTextWithoutPeriod)||ocrLines.filter(line=>!/per[ií]odo|period/i.test(line)).map(parseCertificateDate).find(Boolean)||null;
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
 finally{clear();}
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
fillCountryOptions();
const {data:{session}}=await supabase.auth.getSession();
if(session){try{await showSession(session);}catch(e){await supabase.auth.signOut();message("armyAuthMessage","No pudimos cargar tu perfil. Intenta iniciar sesión otra vez.");}}
