import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const SUPABASE_URL = "https://kerhrpdrmxkffelufgbh.supabase.co";
const SUPABASE_KEY = "sb_publishable_YcuXmeEyELRoHV8AFdwi2A_AYfDDPKC";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
const $ = (id) => document.getElementById(id);
const authBox=$("armyAuth"), dashboard=$("armyDashboard"), authForm=$("armyAuthForm");
let currentUser=null, currentUsername="", tesseractWorker=null, certificateOcrRunActive=false, approvedMnetCertificate=null, mnetStorageReady=true, approvedCoogoongCertificate=null, approvedWhosfanCertificate=null;
const armyCountries=[["AF","Afganistán"],["AL","Albania"],["DZ","Argelia"],["AD","Andorra"],["AO","Angola"],["AG","Antigua y Barbuda"],["AR","Argentina"],["AM","Armenia"],["AU","Australia"],["AT","Austria"],["AZ","Azerbaiyán"],["BS","Bahamas"],["BH","Baréin"],["BD","Bangladés"],["BB","Barbados"],["BY","Bielorrusia"],["BE","Bélgica"],["BZ","Belice"],["BJ","Benín"],["BT","Bután"],["BO","Bolivia"],["BA","Bosnia y Herzegovina"],["BW","Botsuana"],["BR","Brasil"],["BN","Brunéi"],["BG","Bulgaria"],["BF","Burkina Faso"],["BI","Burundi"],["CV","Cabo Verde"],["KH","Camboya"],["CM","Camerún"],["CA","Canadá"],["CF","República Centroafricana"],["TD","Chad"],["CL","Chile"],["CN","China"],["CO","Colombia"],["KM","Comoras"],["CG","Congo"],["CD","República Democrática del Congo"],["CR","Costa Rica"],["CI","Costa de Marfil"],["HR","Croacia"],["CU","Cuba"],["CY","Chipre"],["CZ","Chequia"],["DK","Dinamarca"],["DJ","Yibuti"],["DM","Dominica"],["DO","República Dominicana"],["EC","Ecuador"],["EG","Egipto"],["SV","El Salvador"],["GQ","Guinea Ecuatorial"],["ER","Eritrea"],["EE","Estonia"],["SZ","Esuatini"],["ET","Etiopía"],["FJ","Fiyi"],["FI","Finlandia"],["FR","Francia"],["GA","Gabón"],["GM","Gambia"],["GE","Georgia"],["DE","Alemania"],["GH","Ghana"],["GR","Grecia"],["GD","Granada"],["GT","Guatemala"],["GN","Guinea"],["GW","Guinea-Bisáu"],["GY","Guyana"],["HT","Haití"],["HN","Honduras"],["HU","Hungría"],["IS","Islandia"],["IN","India"],["ID","Indonesia"],["IR","Irán"],["IQ","Irak"],["IE","Irlanda"],["IL","Israel"],["IT","Italia"],["JM","Jamaica"],["JP","Japón"],["JO","Jordania"],["KZ","Kazajistán"],["KE","Kenia"],["KI","Kiribati"],["KP","Corea del Norte"],["KR","Corea del Sur"],["KW","Kuwait"],["KG","Kirguistán"],["LA","Laos"],["LV","Letonia"],["LB","Líbano"],["LS","Lesoto"],["LR","Liberia"],["LY","Libia"],["LI","Liechtenstein"],["LT","Lituania"],["LU","Luxemburgo"],["MG","Madagascar"],["MW","Malaui"],["MY","Malasia"],["MV","Maldivas"],["ML","Malí"],["MT","Malta"],["MH","Islas Marshall"],["MR","Mauritania"],["MU","Mauricio"],["MX","México"],["FM","Micronesia"],["MD","Moldavia"],["MC","Mónaco"],["MN","Mongolia"],["ME","Montenegro"],["MA","Marruecos"],["MZ","Mozambique"],["MM","Myanmar"],["NA","Namibia"],["NR","Nauru"],["NP","Nepal"],["NL","Países Bajos"],["NZ","Nueva Zelanda"],["NI","Nicaragua"],["NE","Níger"],["NG","Nigeria"],["MK","Macedonia del Norte"],["NO","Noruega"],["OM","Omán"],["PK","Pakistán"],["PW","Palaos"],["PA","Panamá"],["PG","Papúa Nueva Guinea"],["PY","Paraguay"],["PE","Perú"],["PH","Filipinas"],["PL","Polonia"],["PT","Portugal"],["QA","Catar"],["RO","Rumanía"],["RU","Rusia"],["RW","Ruanda"],["KN","San Cristóbal y Nieves"],["LC","Santa Lucía"],["VC","San Vicente y las Granadinas"],["WS","Samoa"],["SM","San Marino"],["ST","Santo Tomé y Príncipe"],["SA","Arabia Saudita"],["SN","Senegal"],["RS","Serbia"],["SC","Seychelles"],["SL","Sierra Leona"],["SG","Singapur"],["SK","Eslovaquia"],["SI","Eslovenia"],["SB","Islas Salomón"],["SO","Somalia"],["ZA","Sudáfrica"],["SS","Sudán del Sur"],["ES","España"],["LK","Sri Lanka"],["SD","Sudán"],["SR","Surinam"],["SE","Suecia"],["CH","Suiza"],["SY","Siria"],["TW","Taiwán"],["TJ","Tayikistán"],["TZ","Tanzania"],["TH","Tailandia"],["TL","Timor Oriental"],["TG","Togo"],["TO","Tonga"],["TT","Trinidad y Tobago"],["TN","Túnez"],["TR","Turquía"],["TM","Turkmenistán"],["TV","Tuvalu"],["UG","Uganda"],["UA","Ucrania"],["AE","Emiratos Árabes Unidos"],["GB","Reino Unido"],["US","Estados Unidos"],["UY","Uruguay"],["UZ","Uzbekistán"],["VU","Vanuatu"],["VA","Ciudad del Vaticano"],["VE","Venezuela"],["VN","Vietnam"],["YE","Yemen"],["ZM","Zambia"],["ZW","Zimbabue"],["XK","Kosovo"]];
const usernameEmail = (name) => "army_"+name.trim().toLowerCase()+"@accounts.invalid";
function kstDateString(date){const parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(date);const part=type=>parts.find(x=>x.type===type)?.value||"";return part("year")+"-"+part("month")+"-"+part("day");}
function kstDate(){return kstDateString(new Date());}
function assertCertificateDay(logDate){const diff=Math.round((Date.parse(kstDate()+"T00:00:00Z")-Date.parse(String(logDate||"")+"T00:00:00Z"))/86400000);if(!logDate||isNaN(diff)||diff<0||diff>2)throw new Error("Este certificado ya no se puede registrar.");}
const isCertificateDayError=error=>String(error?.message||"").includes("certificate_day_out_of_window");
function prettyKstDate(date){return new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",day:"numeric",month:"long",year:"numeric"}).format(new Date(date+"T12:00:00+09:00"));}
function message(id,text,type=""){const el=$(id);el.textContent=text;el.className="army-message"+(type?" "+type:"");}
function setAuthMode(loading){$("armyLoginButton").disabled=loading;$("armySignupButton").disabled=loading;}

const MNET_CATEGORIES=[
 {id:"global_popular_artist",label:"GLOBAL POPULAR ARTIST"},
 {id:"hanteo_top_10",label:"HANTEO TOP 10"},
 {id:"forbes_korea_best_kpop_artist",label:"Forbes Korea Best K-POP Artist"}
];
const mnetCategoryLabel=id=>MNET_CATEGORIES.find(category=>category.id===id)?.label||id||"Mnet Plus";
const COOGOONG_CATEGORIES=[
 {id:"global_popular_artist",label:"GLOBAL POPULAR ARTIST"},
 {id:"hanteo_top_10",label:"HANTEO TOP 10"}
];
const coogoongCategoryLabel=id=>COOGOONG_CATEGORIES.find(category=>category.id===id)?.label||"";
const WHOSFAN_CATEGORIES=MNET_CATEGORIES;
const whosfanCategoryLabel=id=>WHOSFAN_CATEGORIES.find(category=>category.id===id)?.label||id||"Whosfan";
const isMnetStorageMissing=error=>{
 const text=[error?.code,error?.message,error?.details,error?.hint].join(" ").toLowerCase();
 return error?.code==="42P01"||error?.code==="PGRST202"||error?.code==="PGRST205"||text.includes("army_mnet_plus_certificates")||text.includes("get_mnet_plus_")||text.includes("schema cache");
};
const isCoogoongStorageMissing=error=>{
 const text=[error?.code,error?.message,error?.details,error?.hint].join(" ").toLowerCase();
 return error?.code==="42P01"||error?.code==="PGRST202"||error?.code==="PGRST205"||text.includes("army_coogoong_certificates")||text.includes("get_coogoong_")||text.includes("schema cache");
};
const isCoogoongCategoryMissing=error=>{
 const text=[error?.code,error?.message,error?.details,error?.hint].join(" ").toLowerCase();
 return text.includes("category")&&(text.includes("does not exist")||text.includes("could not find")||error?.code==="42703"||error?.code==="PGRST204");
};
const isWhosfanStorageMissing=error=>{
 const text=[error?.code,error?.message,error?.details,error?.hint].join(" ").toLowerCase();
 return error?.code==="42P01"||error?.code==="PGRST202"||error?.code==="PGRST205"||text.includes("army_whosfan_certificates")||text.includes("get_whosfan_")||text.includes("schema cache");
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
  new Promise((_,reject)=>{importTimer=setTimeout(()=>reject(new Error("No se pudo cargar la subida de certificados. Comprueba internet y vuelve a intentarlo.")),15000);})
 ]).finally(()=>clearTimeout(importTimer));
 const createWorker=mod.createWorker||mod.default?.createWorker;
 if(typeof createWorker!=="function")throw new Error("No se pudo cargar la subida de certificados. Recarga la página e inténtalo de nuevo.");
 let initTimer,initTimedOut=false;
 try{
  const workerPromise=createWorker("eng",1).then(async worker=>{
   if(initTimedOut){try{Promise.resolve(worker.terminate()).catch(()=>{});}catch(_){}return null;}
   return worker;
  });
  tesseractWorker=await Promise.race([
   workerPromise,
   new Promise((_,reject)=>{initTimer=setTimeout(()=>{initTimedOut=true;reject(new Error("La subida tardó demasiado en comenzar. Comprueba tu conexión y vuelve a intentarlo."));},20000);})
  ]);
  if(!tesseractWorker)throw new Error("La subida se reinició. Vuelve a seleccionar el certificado.");
 }finally{clearTimeout(initTimer);}
 return tesseractWorker;
}
async function recognizeCertificateImage(image,timeoutMs=30000){
 const worker=await ensureCertificateOcrWorker();
 let timer;
 try{
  return await Promise.race([
   worker.recognize(image,{},{blocks:true}),
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("La subida está tardando más de lo esperado. Vuelve a intentarlo con la imagen completa y nítida.")),timeoutMs);})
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
   new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error("La preparación de la subida tardó demasiado. Vuelve a intentarlo con la imagen completa y nítida.")),15000);})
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
const armyCountryCoords={MX:[23.6,-102.6],US:[39.8,-98.6],CA:[56.1,-106.3],GT:[15.5,-90.3],HN:[15.2,-86.4],SV:[13.8,-88.9],NI:[12.9,-85],CR:[9.7,-84],PA:[8.5,-80.8],CU:[21.5,-78.7],DO:[18.7,-70.2],PR:[18.2,-66.5],CO:[4.6,-74.1],VE:[7.1,-66.2],EC:[-1.8,-78.2],PE:[-9.2,-75],BR:[-14.2,-51.9],BO:[-16.3,-63.6],PY:[-23.4,-58.4],CL:[-31.8,-70.7],AR:[-38.4,-63.6],UY:[-32.5,-55.8],ES:[40.2,-3.6],PT:[39.6,-8],FR:[46.6,2.5],GB:[54,-2.5],IE:[53.2,-8.2],DE:[51.2,10.4],NL:[52.2,5.3],BE:[50.6,4.6],CH:[46.8,8.2],AT:[47.6,14.1],IT:[42.8,12.8],PL:[51.9,19.1],CZ:[49.8,15.5],SK:[48.7,19.7],HU:[47.2,19.5],RO:[45.9,25],BG:[42.8,25.5],GR:[39.1,21.8],SE:[62,15],NO:[64.6,11.5],FI:[63.2,25.9],DK:[56.3,9.5],UA:[48.4,31.2],RU:[61.5,105.3],TR:[38.9,35.2],IL:[31,34.9],SA:[24.6,45.1],AE:[24.2,54.3],QA:[25.4,51.2],EG:[26.8,30.8],MA:[31.8,-6],DZ:[28.3,1.7],NG:[9.6,7.5],KE:[0.5,37.9],ZA:[-29,24.7],IN:[21.1,78.4],PK:[30.4,69.3],BD:[23.7,90.4],TH:[15.9,101],VN:[14.1,108.3],MY:[4.2,102.2],SG:[1.35,103.8],ID:[-2.2,118],PH:[12.9,121.8],CN:[35,104.9],TW:[23.7,121],HK:[22.3,114.2],JP:[36.2,138.3],KR:[36.5,127.9],AU:[-25.3,133.8],NZ:[-41.8,172.8],NP:[28.4,84.1],LK:[7.9,80.7],MM:[21.9,96],KH:[12.6,105],LA:[19.9,102.5],MN:[46.9,103.8],KZ:[48.2,66.9],UZ:[41.4,64.6],IR:[32.4,53.7],IQ:[33.2,43.7],JO:[31.2,36.6],LB:[33.9,35.9],KW:[29.3,47.5],OM:[21.5,57.9],GH:[8.2,-1.2],CI:[7.6,-5.6],CM:[5.7,12.3],AO:[-12.5,17.9],ET:[9.1,40.5],TZ:[-6.4,35],MZ:[-17.3,35.5],MG:[-19,47],IS:[65,-18.7],HR:[45.3,16.4],RS:[44,20.8],BA:[43.9,17.7],AL:[41.2,20.2],MK:[41.6,21.7],SI:[46.1,14.9],LT:[56,23.9],LV:[56.9,24.6],EE:[58.6,25],BY:[53.7,27.9],GE:[42.3,43.7],AM:[40.3,44.9],AZ:[40.1,47.6],FJ:[-17.7,178.1]};
const armyMapRows=["0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","0000000000000000000000000000000000011111111000000000000000000000000000000000000000000000000000000000","0000000000000000000000000000000000011111111100000000000000000000000000000111111111000000000000000000","0000011111111110000000000000000000111111111100000000000011100000000001111111111111111111111110000000","0000111111111111111111111000000000011111100000000000001111111111111111111111111111111111111111111100","0000111111111111111111111111000000001110000000000000111111111111111111111111111111111111111111111100","0000011100001111111111111111100000000000000000000001111111111111111111111111111111111111111111100000","0000000000000111111111111111111000000000000000000100111111111111111111111111111111111111111111000000","0000000000000011111111111111111100000000000000000101111111111111111111111111111111111111111111000000","0000000000000001111111111111111110000000000000000111111111111111111111111111111111111111111110000000","0000000000000000111111111111111110000000000000000011111111000111111111111111111111111111111100000000","0000000000000000111111111111110000000000000000011110001111000111111111111111111111111111100000000000","0000000000000000111111111111100000000000000000011100001010111111111111111111111111111111100000000000","0000000000000000011111111111100000000000000000001111100000111111111111111111111111111110000000000000","0000000000000000001111111111000000000000000000001111111111011111111111111111111111110000000000000000","0000000000000000000111100001000000000000000000011111111111111111111111111111111111110000000000000000","0000000000000000000111100000000000000000000000111111111111111111100001111111111111100000000000000000","0000000000000000000001100100000000000000000001111111111111111111110001111100111110000000000000000000","0000000000000000000000011100000000000000000001111111111111111111100000111000111100010000000000000000","0000000000000000000000000010000000000000000001111111111111111111000000010000011100010000000000000000","0000000000000000000000000000001100000000000000111111111111111111000000010000011100010000000000000000","0000000000000000000000000000011111100000000000011111111111111111000000000000001000110000000000000000","0000000000000000000000000000111111110000000000000000111111111110000000000000000001100000000000000000","0000000000000000000000000000111111110000000000000000111111111100000000000000000011110000000000000000","0000000000000000000000000000111111111100000000000000011111111100000000000000000000010001110000000000","0000000000000000000000000000111111111111000000000000011111111000000000000000000110000000111000000000","0000000000000000000000000000011111111111000000000000011111111000000000000000000000000000000000000000","0000000000000000000000000000011111111110000000000000011111111000000000000000000000000111010000000000","0000000000000000000000000000001111111110000000000000001111110011000000000000000000001111110000000000","0000000000000000000000000000000111111110000000000000001111110010000000000000000000111111111100000000","0000000000000000000000000000001111111000000000000000001111100010000000000000000000111111111100000000","0000000000000000000000000000001111110000000000000000001111100000000000000000000000111111111100000000","0000000000000000000000000000001111110000000000000000000111000000000000000000000000111111111100000000","0000000000000000000000000000001111100000000000000000000000000000000000000000000000000000111100000000","0000000000000000000000000000001111000000000000000000000000000000000000000000000000000000000000000010","0000000000000000000000000000001110000000000000000000000000000000000000000000000000000000000000000000","0000000000000000000000000000011100000000000000000000000000000000000000000000000000000000000000001000","0000000000000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000","0000000000000000000000000000001000000000000000000000000000000000000000000000000000000000000000000000","0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"];
const armyRankingState={app:"mnet",mnet:{rows:[],unavailable:false},coogoong:{rows:[],unavailable:false},whosfan:{rows:[],unavailable:false}};
const armyRankingMeta={
 mnet:{caption:"Ranking global por país según los certificados de Mnet Plus.",unit:()=>" cert.",value:row=>Number(row.certificate_count||0)},
 coogoong:{caption:"Ranking global por país según los certificados de coogoong.",unit:()=>" cert.",value:row=>Number(row.certificate_count||0)},
 whosfan:{caption:"Ranking global por país según los certificados de Whosfan.",unit:()=>" cert.",value:row=>Number(row.certificate_count||0)}
};
function armyRankingRows(app){
 const meta=armyRankingMeta[app];
 return (armyRankingState[app].rows||[])
  .filter(row=>/^[A-Z]{2}$/.test(row.country_code||""))
  .map(row=>({
   code:row.country_code,
   country:armyCountries.find(item=>item[0]===row.country_code)?.[1]||row.country_code,
   value:meta.value(row),
   participants:Number(row.participant_count||0)
  }))
  .filter(row=>row.value!=null&&row.value>0)
  .sort((x,y)=>y.value-x.value||y.participants-x.participants||x.country.localeCompare(y.country,"es"));
}
function renderArmyWorldMap(ranking){
 const host=$("armyWorldMap");if(!host)return;
 const top=Math.max(1,...ranking.map(row=>row.value));
 let dots="";
 armyMapRows.forEach((row,r)=>{for(let c=0;c<row.length;c++){if(row[c]==="1")dots+='<circle cx="'+(c*10+5)+'" cy="'+(r*10+5)+'" r="2.1"/>';}});
 let markers="";
 for(const row of ranking){
  const coord=armyCountryCoords[row.code];if(!coord)continue;
  const x=(coord[1]+180)/360*1000,y=(82-coord[0])/140*400;
  const glow=Math.max(.25,Math.sqrt(row.value/top));
  markers+='<g style="--marker-glow:'+glow.toFixed(3)+'"><circle class="army-map-halo" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(9+glow*10).toFixed(1)+'"/><circle class="army-map-pin" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(3+glow*2.6).toFixed(1)+'"/></g>';
 }
 host.innerHTML='<svg viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g class="army-map-dots">'+dots+"</g>"+markers+"</svg>";
}
function renderArmyGlobalRanking(){
 const app=armyRankingState.app,meta=armyRankingMeta[app],state=armyRankingState[app];
 document.querySelectorAll("[data-ranking-app]").forEach(button=>{
  const active=button.dataset.rankingApp===app;
  button.classList.toggle("is-active",active);
  button.setAttribute("aria-selected",String(active));
 });
 const caption=$("armyRankingCaption");if(caption)caption.textContent=meta.caption;
 const ranking=armyRankingRows(app);
 renderArmyWorldMap(ranking);
 const list=$("armyGlobalCountryRanking");if(!list)return;
 list.innerHTML="";
 if(!ranking.length){
  const li=document.createElement("li");li.className="army-muted";
  li.textContent=state.unavailable?"Aún no está activado.":"Aún no hay registros.";
  list.append(li);return;
 }
 const top=Math.max(1,...ranking.map(row=>row.value));
 ranking.forEach((row,index)=>{
  const li=document.createElement("li");
  const name=document.createElement("span");name.className="army-global-country-name";
  name.textContent="#"+(index+1)+" "+armyFlag(row.code)+" "+row.country;
  const bomb=document.createElement("span");bomb.className="army-country-bomb";bomb.setAttribute("aria-hidden","true");
  bomb.style.setProperty("--bomb-glow",Math.max(.18,Math.sqrt(row.value/top)).toFixed(3));
  bomb.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="14.5" r="7.5" fill="#7c3aed"/><rect x="10.4" y="2" width="3.2" height="4.6" rx="1" fill="#2b1152"/><circle cx="12" cy="14.5" r="3" fill="#c4b5fd"/><circle cx="12" cy="6.4" r="1.4" fill="#ef4444"/></svg>';
  const count=document.createElement("span");count.className="army-global-country-count";
  count.textContent=row.value.toLocaleString("es-MX")+meta.unit(row.value);
  li.append(name,bomb,count);list.append(li);
 });
}
document.querySelectorAll("[data-ranking-app]").forEach(button=>button.addEventListener("click",()=>{
 armyRankingState.app=button.dataset.rankingApp;
 renderArmyGlobalRanking();
}));
renderArmyGlobalRanking();
function renderMnetHistory(rows,unavailable=false){
 const count=$("armyMnetHistoryCount");if(count)count.textContent="("+(rows?.length||0)+")";
 const list=$("armyMnetHistory");if(!list)return;
 list.innerHTML="";
 if(!rows?.length){
  list.innerHTML='<p class="army-muted">'+(unavailable?"El registro de Mnet Plus aún no está activado en la base de datos.":"Aún no has registrado certificados de Mnet Plus.")+"</p>";
  return;
 }
 for(const row of rows){
  const item=document.createElement("div");item.className="army-history-item";
  const left=document.createElement("span");
  left.textContent=mnetCategoryLabel(row.category)+" · "+prettyKstDate(row.log_date);
  const right=document.createElement("strong");right.textContent=row.country_code?armyFlag(row.country_code):"";
  item.append(left,right);
  const actions=document.createElement("div");actions.className="army-history-actions";
  const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";
  remove.addEventListener("click",async()=>{
   if(!window.confirm("¿Eliminar este certificado de Mnet Plus? El ranking global por país se recalculará sin este registro."))return;
   remove.disabled=true;remove.textContent="Eliminando…";
   try{
    const {data:deleted,error}=await supabase.from("army_mnet_plus_certificates").delete().eq("id",row.id).eq("user_id",currentUser.id).select("id");
    if(error)throw error;
    if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza la página e inténtalo de nuevo.");
    await loadMnetPlus();await loadCertificateHistory();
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
  supabase.rpc("get_mnet_plus_country_ranking"),
  supabase.from("army_mnet_plus_certificates").select("id,category,certificate_number,country_code,log_date,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
 ]);
 const resultError=result=>result.status==="rejected"?result.reason:(result.value?.error||null);
 const rankingError=resultError(rankingResult),historyError=resultError(historyResult);
 const errors=[rankingError,historyError].filter(Boolean);
 mnetStorageReady=!isMnetStorageMissing(historyError);
 if(errors.some(error=>!isMnetStorageMissing(error)))console.warn("No se pudo cargar todo Mnet Plus:",errors);
 armyRankingState.mnet={rows:rankingResult.status==="fulfilled"&&!rankingResult.value.error?rankingResult.value.data||[]:[],unavailable:isMnetStorageMissing(rankingError)};
 renderArmyGlobalRanking();
 renderMnetHistory(historyResult.status==="fulfilled"&&!historyResult.value.error?historyResult.value.data||[]:[],isMnetStorageMissing(historyError));
}
function renderCoogoongHistory(rows,unavailable=false){
 const count=$("armyCoogoongHistoryCount");if(count)count.textContent="("+(rows?.length||0)+")";
 const list=$("armyCoogoongHistory");if(!list)return;
 list.innerHTML="";
 if(!rows?.length){
  list.innerHTML='<p class="army-muted">'+(unavailable?"El registro de coogoong aún no está activado en la base de datos.":"Aún no has registrado certificados de coogoong.")+"</p>";
  return;
 }
 for(const row of rows){
  const item=document.createElement("div");item.className="army-history-item";
  const left=document.createElement("span");
  const votes=Number(row.votes||0);
  const categoryLabel=coogoongCategoryLabel(row.category);
  left.textContent=(categoryLabel?categoryLabel+" · ":"")+prettyKstDate(row.log_date)+" · "+votes.toLocaleString("es-MX")+(votes===1?" voto":" votos");
  const right=document.createElement("strong");right.textContent=row.country_code?armyFlag(row.country_code):"";
  item.append(left,right);
  const actions=document.createElement("div");actions.className="army-history-actions";
  const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";
  remove.addEventListener("click",async()=>{
   if(!window.confirm("¿Eliminar este certificado de coogoong? El ranking global por país se recalculará sin este registro."))return;
   remove.disabled=true;remove.textContent="Eliminando…";
   try{
    const {data:deleted,error}=await supabase.from("army_coogoong_certificates").delete().eq("id",row.id).eq("user_id",currentUser.id).select("id");
    if(error)throw error;
    if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza la página e inténtalo de nuevo.");
    await loadCoogoong();await loadCertificateHistory();
   }catch(error){
    remove.disabled=false;remove.textContent="Eliminar certificado";
    window.alert(isCoogoongStorageMissing(error)?"El registro de coogoong aún no está activado en la base de datos.":(error.message||"No se pudo eliminar el certificado."));
   }
  });
  actions.append(remove);item.append(actions);list.append(item);
 }
}
async function loadCoogoong(){
 if(!currentUser)return;
 const [rankingResult,initialHistoryResult]=await Promise.allSettled([
  supabase.rpc("get_coogoong_country_ranking"),
  supabase.from("army_coogoong_certificates").select("id,category,nickname,votes,country_code,log_date,participation_at,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
 ]);
 const resultError=result=>result.status==="rejected"?result.reason:(result.value?.error||null);
 let historyResult=initialHistoryResult;
 if(isCoogoongCategoryMissing(resultError(historyResult))){
  historyResult=await Promise.allSettled([
   supabase.from("army_coogoong_certificates").select("id,nickname,votes,country_code,log_date,participation_at,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
  ]).then(results=>results[0]);
 }
 const rankingError=resultError(rankingResult),historyError=resultError(historyResult);
 const errors=[rankingError,historyError].filter(Boolean);
 if(errors.some(error=>!isCoogoongStorageMissing(error)))console.warn("No se pudo cargar todo coogoong:",errors);
 const coogoongRankingRows=rankingResult.status==="fulfilled"&&!rankingResult.value.error?rankingResult.value.data||[]:[];
 armyRankingState.coogoong={rows:coogoongRankingRows,unavailable:isCoogoongStorageMissing(rankingError)};
 renderArmyGlobalRanking();
 renderCoogoongHistory(historyResult.status==="fulfilled"&&!historyResult.value.error?historyResult.value.data||[]:[],isCoogoongStorageMissing(historyError));
}
function renderWhosfanHistory(rows,unavailable=false){
 const count=$("armyWhosfanHistoryCount");if(count)count.textContent="("+(rows?.length||0)+")";
 const list=$("armyWhosfanHistory");if(!list)return;
 list.innerHTML="";
 if(!rows?.length){
  list.innerHTML='<p class="army-muted">'+(unavailable?"El registro de Whosfan aún no está activado en la base de datos.":"Aún no has registrado certificados de Whosfan.")+"</p>";
  return;
 }
 for(const row of rows){
  const item=document.createElement("div");item.className="army-history-item";
  const left=document.createElement("span");
  left.textContent=whosfanCategoryLabel(row.category)+" · "+prettyKstDate(row.log_date);
  const right=document.createElement("strong");right.textContent=row.country_code?armyFlag(row.country_code):"";
  item.append(left,right);
  const actions=document.createElement("div");actions.className="army-history-actions";
  const remove=document.createElement("button");remove.type="button";remove.className="army-delete-certificate";remove.textContent="Eliminar certificado";
  remove.addEventListener("click",async()=>{
   if(!window.confirm("¿Eliminar este certificado de Whosfan? El ranking global por país se recalculará sin este registro."))return;
   remove.disabled=true;remove.textContent="Eliminando…";
   try{
    const {data:deleted,error}=await supabase.from("army_whosfan_certificates").delete().eq("id",row.id).eq("user_id",currentUser.id).select("id");
    if(error)throw error;
    if(!deleted?.length)throw new Error("No se pudo eliminar el registro. Actualiza la página e inténtalo de nuevo.");
    await loadWhosfan();await loadCertificateHistory();
   }catch(error){
    remove.disabled=false;remove.textContent="Eliminar certificado";
    window.alert(isWhosfanStorageMissing(error)?"El registro de Whosfan aún no está activado en la base de datos.":(error.message||"No se pudo eliminar el certificado."));
   }
  });
  actions.append(remove);item.append(actions);list.append(item);
 }
}
async function loadWhosfan(){
 if(!currentUser)return;
 const [rankingResult,historyResult]=await Promise.allSettled([
  supabase.rpc("get_whosfan_country_ranking"),
  supabase.from("army_whosfan_certificates").select("id,category,nickname,votes,country_code,log_date,voted_at,submitted_at").eq("user_id",currentUser.id).order("submitted_at",{ascending:false}).limit(100)
 ]);
 const resultError=result=>result.status==="rejected"?result.reason:(result.value?.error||null);
 const rankingError=resultError(rankingResult),historyError=resultError(historyResult);
 const errors=[rankingError,historyError].filter(Boolean);
 if(errors.some(error=>!isWhosfanStorageMissing(error)))console.warn("No se pudo cargar todo Whosfan:",errors);
 armyRankingState.whosfan={rows:rankingResult.status==="fulfilled"&&!rankingResult.value.error?rankingResult.value.data||[]:[],unavailable:isWhosfanStorageMissing(rankingError)};
 renderArmyGlobalRanking();
 renderWhosfanHistory(historyResult.status==="fulfilled"&&!historyResult.value.error?historyResult.value.data||[]:[],isWhosfanStorageMissing(historyError));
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
  dashboardNotice().textContent="Tu sesión está activa. No pudimos cargar el historial de votos; puedes volver a intentarlo actualizando la página.";
 }
 try{await loadMnetPlus();}catch(mnetError){console.warn("No se pudo cargar Mnet Plus:",mnetError);}
 try{await loadCoogoong();}catch(coogoongError){console.warn("No se pudo cargar coogoong:",coogoongError);}
 try{await loadWhosfan();}catch(whosfanError){console.warn("No se pudo cargar Whosfan:",whosfanError);}
 try{await loadCertificateHistory();}catch(certHistoryError){console.warn("No se pudo cargar el historial de certificados:",certHistoryError);}
}
async function loadHistory(){
 const [{data:profile,error:pErr},{data:logs,error:lErr}] = await Promise.all([
  supabase.from("army_profiles").select("friend_count").eq("user_id",currentUser.id).single(),
  supabase.from("army_heart_daily_logs").select("id,log_date,friend_count,hearts_required,voted_hearts,voter_name,target_member,submitted_at").eq("user_id",currentUser.id).order("log_date",{ascending:false}).limit(500)
 ]);
 if(pErr)throw pErr;if(lErr)throw lErr;

 const today=kstDate();
 const historyBox=$("armyHistory");historyBox.innerHTML="";
 if(!(logs||[]).length){
  historyBox.innerHTML='<p class="army-muted">Aún no hay registros de Choeaedol en tu historial.</p>';
 }else{
  const totalVotes=(logs||[]).reduce((n,x)=>n+Number(x.voted_hearts||0),0);
  const dates=(logs||[]).map(x=>x.log_date).filter(Boolean).sort();
  const firstDate=dates[0],lastDate=dates[dates.length-1];
  const period=firstDate===lastDate?prettyKstDate(firstDate):prettyKstDate(firstDate)+" – "+prettyKstDate(lastDate);
  const row=document.createElement("div");row.className="army-history-item";
  const summary=document.createElement("span");
  summary.textContent="Choeaedol · Votos totales: "+totalVotes.toLocaleString("es-MX")+" · Periodo: "+period;
  row.append(summary);historyBox.append(row);
 }
}
async function loadCertificateHistory(){
 const box=$("armyCertificateHistory");if(!box||!currentUser)return;
 const apps=[
  {table:"army_mnet_plus_certificates",label:"Mnet Plus"},
  {table:"army_coogoong_certificates",label:"coogoong"},
  {table:"army_whosfan_certificates",label:"Whosfan"}
 ];
 const results=await Promise.all(apps.map(app=>supabase.from(app.table).select("category,log_date").eq("user_id",currentUser.id).order("log_date",{ascending:false}).limit(500)));
 const byDay=new Map();
 results.forEach((result,appIndex)=>{
  if(result.error){console.warn("No se pudo cargar el historial de certificados de "+apps[appIndex].label+":",result.error);return;}
  (result.data||[]).forEach(row=>{
   if(!row.log_date)return;
   if(!byDay.has(row.log_date))byDay.set(row.log_date,[0,0,0]);
   byDay.get(row.log_date)[appIndex]++;
  });
 });
 // Gráfica de los últimos 7 días KST: certificados totales por día
 // (Mnet Plus + coogoong + Whosfan, por log_date KST).
 const chart=$("armyWeeklyChart");
 if(chart){
  chart.innerHTML="";
  const todayDate=new Date(kstDate()+"T12:00:00Z"), week=[];
  for(let i=6;i>=0;i--){const d=new Date(todayDate);d.setUTCDate(d.getUTCDate()-i);week.push(d.toISOString().slice(0,10));}
  const totals=week.map(date=>(byDay.get(date)||[0,0,0]).reduce((sum,n)=>sum+n,0));
  const max=Math.max(1,...totals);
  week.forEach((date,i)=>{
   const total=totals[i],day=document.createElement("div");day.className="army-chart-day";
   day.title=prettyKstDate(date)+": "+total+(total===1?" certificado":" certificados");
   const value=document.createElement("strong");value.textContent=String(total);
   const bar=document.createElement("div");bar.className="army-chart-bar";bar.style.height=(total?Math.max(6,Math.round(total/max*40)):3)+"px";
   const label=document.createElement("small");label.textContent=new Intl.DateTimeFormat("es-MX",{timeZone:"Asia/Seoul",weekday:"short"}).format(new Date(date+"T12:00:00+09:00")).replace(".","");
   day.append(value,bar,label);chart.append(day);
  });
 }
 box.innerHTML="";
 const days=[...byDay.keys()].sort().reverse();
 if(!days.length){
  box.innerHTML='<p class="army-muted">Aún no hay certificados registrados.</p>';
  return;
 }
 days.forEach(day=>{
  const counts=byDay.get(day);
  const parts=apps.map((app,i)=>counts[i]?app.label+" "+counts[i]:null).filter(Boolean);
  const row=document.createElement("div");row.className="army-history-item";
  const text=document.createElement("span");
  text.textContent=prettyKstDate(day)+" · "+parts.join(" · ");
  row.append(text);box.append(row);
 });
}
let lastArmyKstDate=kstDate();
function updateRankingResetCountdown(){
 const el=$("armyRankingResetCountdown");if(!el)return;
 const kstNow=Date.now()+9*60*60*1000;
 const remain=86400000-(kstNow%86400000);
 const pad=value=>String(value).padStart(2,"0");
 el.textContent="Se actualiza en "+pad(Math.floor(remain/3600000))+":"+pad(Math.floor(remain%3600000/60000))+":"+pad(Math.floor(remain%60000/1000));
}
updateRankingResetCountdown();
window.__btsRegisterSecondTick?.(()=>{
 updateRankingResetCountdown();
 const currentDate=kstDate();
 if(currentDate===lastArmyKstDate)return;
 lastArmyKstDate=currentDate;
 approvedMnetCertificate=null;approvedCoogoongCertificate=null;approvedWhosfanCertificate=null;
 $("armyWeeklyChart").innerHTML="";if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;if($("armyMnetCertificate"))$("armyMnetCertificate").value="";
 if($("armyCoogoongConfirmBlock"))$("armyCoogoongConfirmBlock").hidden=true;if($("armyCoogoongCertificate"))$("armyCoogoongCertificate").value="";
 if($("armyWhosfanConfirmBlock"))$("armyWhosfanConfirmBlock").hidden=true;if($("armyWhosfanCertificate"))$("armyWhosfanCertificate").value="";
 if(currentUser){
  Promise.allSettled([loadHistory(),loadMnetPlus(),loadCoogoong(),loadWhosfan(),loadCertificateHistory()]).then(results=>results.forEach(result=>{if(result.status==="rejected")console.warn("No se pudo actualizar el resumen diario KST:",result.reason);}));
 }
});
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
$("armyLogoutButton").addEventListener("click",async()=>{await supabase.auth.signOut();currentUser=null;currentUsername="";approvedMnetCertificate=null;approvedCoogoongCertificate=null;approvedWhosfanCertificate=null;if($("armyMnetDailyBlock"))$("armyMnetDailyBlock").hidden=true;if($("armyCoogoongConfirmBlock"))$("armyCoogoongConfirmBlock").hidden=true;if($("armyWhosfanConfirmBlock"))$("armyWhosfanConfirmBlock").hidden=true;dashboard.hidden=true;authBox.hidden=false;message("armyAuthMessage","Has cerrado sesión.");});
async function getArmyCountry(appLabel="Mnet Plus"){
 if(!currentUser)throw new Error("Inicia sesión para registrar tu certificado de "+appLabel+".");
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
const showMnetNotice=text=>{const notice=$("armyMnetNotice");if(!notice)return;$("armyMnetNoticeText").textContent=text;notice.hidden=false;$("armyMnetNoticeClose")?.focus();};
const hideMnetNotice=()=>{const notice=$("armyMnetNotice");if(notice)notice.hidden=true;};
$("armyMnetNoticeClose")?.addEventListener("click",hideMnetNotice);
$("armyMnetNotice")?.addEventListener("click",event=>{if(event.target===event.currentTarget)hideMnetNotice();});
const setMnetUploading=uploading=>{const el=$("armyMnetUploading");if(el)el.hidden=!uploading;};
document.querySelectorAll('input[name="armyMnetCategory"]').forEach(input=>{
 input.addEventListener("change",()=>{
  if(!approvedMnetCertificate||!input.checked)return;
  approvedMnetCertificate.category=input.value;
 });
});
$("armyMnetCertificate")?.addEventListener("change",async(event)=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 approvedMnetCertificate=null;$("armyMnetDailyBlock").hidden=true;
 const clear=()=>{input.value="";};
 if(certificateOcrRunActive){showMnetNotice("Espera a que termine la subida anterior.");clear();return;}
 const category=document.querySelector('input[name="armyMnetCategory"]:checked')?.value||"";
 if(!category){showMnetNotice("Elige la categoría de tu certificado.");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){showMnetNotice("Usa una imagen JPG, PNG o WEBP.");clear();return;}
 let countryCode="";
 try{
  countryCode=await getArmyCountry();
  if(!countryCode){
   $("armyEditProfileForm").hidden=false;$("armyEditProfilePanel").hidden=false;$("armyHomePanel").hidden=true;
   $("armyEditProfileToggle").setAttribute("aria-expanded","true");
   showMnetNotice("Selecciona tu país en Editar perfil para registrar tu certificado.");
   $("armyCountrySelect").focus({preventScroll:true});clear();return;
  }
 }catch(countryError){
  showMnetNotice("No pudimos comprobar tu país. Intenta de nuevo.");clear();return;
 }
 certificateOcrRunActive=true;input.disabled=true;
 setMnetUploading(true);
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const certificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  const rotateForPortrait=sourceWidth>sourceHeight;
  const scale=Math.max(1400,Math.min(2200,Math.max(sourceWidth,sourceHeight)))/Math.max(sourceWidth,sourceHeight);
  const canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round((rotateForPortrait?sourceHeight:sourceWidth)*scale));
  canvas.height=Math.max(1,Math.round((rotateForPortrait?sourceWidth:sourceHeight)*scale));
  const ctx=canvas.getContext("2d",{willReadFrequently:true});
  if(!ctx)throw new Error("No pudimos procesar tu certificado.");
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
   if(!cropCtx)throw new Error("No pudimos procesar tu certificado.");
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
  if(!best)throw new Error("No pudimos procesar tu certificado. Sube la imagen completa y nítida.");
  const logDate=kstDate();
  assertCertificateDay(logDate);
  approvedMnetCertificate={category,certificateNumber:best.candidate,certificateHash,countryCode,logDate};
  $("armyMnetDailyBlock").hidden=false;
 }catch(error){
  approvedMnetCertificate=null;$("armyMnetDailyBlock").hidden=true;
  showMnetNotice(error.message||"No pudimos procesar tu certificado.");
 }finally{
  clear();input.disabled=false;certificateOcrRunActive=false;setMnetUploading(false);
 }
});
$("armyMnetForm")?.addEventListener("submit",async(event)=>{
 event.preventDefault();
 if(!currentUser||!approvedMnetCertificate){showMnetNotice("Primero sube tu certificado.");return;}
 const approved=approvedMnetCertificate;
 $("armyMnetSubmit").disabled=true;setMnetUploading(true);
 try{assertCertificateDay(approved.logDate);}catch(dayError){showMnetNotice(dayError.message);$("armyMnetSubmit").disabled=false;setMnetUploading(false);return;}
 try{
  const countryCode=await getArmyCountry();
  if(!countryCode)throw new Error("Selecciona tu país en Editar perfil para registrar tu certificado.");
  const {error}=await supabase.from("army_mnet_plus_certificates").insert({
   user_id:currentUser.id,
   category:approved.category,
   certificate_number:approved.certificateNumber,
   certificate_sha256:approved.certificateHash,
   country_code:countryCode,
   log_date:approved.logDate
  });
  if(error){
   if(error.code==="23505")throw new Error("Este certificado ya fue registrado.");
   if(isCertificateDayError(error))throw new Error("Este certificado ya no se puede registrar.");
   if(isMnetStorageMissing(error))throw new Error("El registro aún no está activado.");
   throw error;
  }
  approvedMnetCertificate=null;
  $("armyMnetDailyBlock").hidden=true;$("armyMnetCertificate").value="";
  showMnetNotice("Gracias por votar por BTS, ten un lindo día");
  await loadMnetPlus();await loadCertificateHistory();
 }catch(error){
  showMnetNotice(error.message||"No pudimos guardar tu registro.");
 }finally{
  $("armyMnetSubmit").disabled=false;setMnetUploading(false);
 }
});

// coogoong-parse-start
function parseCoogoongCertificateText(text){
 const source=String(text||"");
 const normalized=source.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const compact=normalized.toLowerCase().replace(/0/g,"o").replace(/[^a-z]/g,"");
 const hasApp=compact.includes("coogoong")||/co+g+o+ng/.test(compact);
 const hasApodoLabel=/ap[o0]d[o0]\b/i.test(normalized);
 const hasFechaLabel=/fecha\s+de\s+participaci/i.test(normalized);
 const hasBts=/\bBTS\b/.test(normalized)||normalized.toUpperCase().split(/[^A-Z0-9]+/).includes("BTS");
 const votesMatch=normalized.match(/([\d][\d.,]{0,9})\s*v[o0]t[o0]s?\b/i);
 const votesValue=votesMatch?parseInt(votesMatch[1].replace(/[.,]/g,""),10):null;
 let nickname="";
 const nicknameMatch=normalized.match(/ap[o0]d[o0]\s*[:\-]?\s*([^\n\r]+)/i);
 if(nicknameMatch){
  nickname=nicknameMatch[1].split(/\bfecha\b/i)[0].replace(/[^A-Za-z0-9._\- ]/g," ").replace(/\s+/g," ").trim().slice(0,60).trim();
 }
 const dateMatch=normalized.match(/(\d{4})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(\d{1,2})\s+(\d{1,2})\s*[:;.]\s*(\d{2})(?:\s*[:;.]\s*(\d{2}))?/);
 let participationAt=null,logDate=null;
 if(dateMatch){
  const year=+dateMatch[1],month=+dateMatch[2],day=+dateMatch[3],hour=+dateMatch[4],minute=+dateMatch[5],second=+(dateMatch[6]||"00");
  if(year>=2024&&year<=2030&&month>=1&&month<=12&&day>=1&&day<=31&&hour<=23&&minute<=59&&second<=59){
   const pad=value=>String(value).padStart(2,"0");
   const candidateDate=year+"-"+pad(month)+"-"+pad(day);
   const candidateAt=candidateDate+"T"+pad(hour)+":"+pad(minute)+":"+pad(second)+"+09:00";
   const parsed=new Date(candidateAt);
   if(!isNaN(parsed)&&parsed.getTime()<=Date.now()+36*60*60*1000){logDate=candidateDate;participationAt=candidateAt;}
  }
 }
 return {
  hasApp,hasApodoLabel,hasFechaLabel,hasBts,
  votes:(votesValue&&votesValue>=1&&votesValue<=1000000)?votesValue:null,
  nickname:(nickname.replace(/[^A-Za-z0-9]/g,"").length>=2)?nickname:"",
  participationAt,logDate
 };
}
function mergeCoogoongReads(reads){
 const merged={hasApp:false,hasApodoLabel:false,hasFechaLabel:false,hasBts:false,votes:null,nickname:"",participationAt:null,logDate:null};
 for(const read of reads){
  merged.hasApp=merged.hasApp||read.hasApp;
  merged.hasApodoLabel=merged.hasApodoLabel||read.hasApodoLabel;
  merged.hasFechaLabel=merged.hasFechaLabel||read.hasFechaLabel;
  merged.hasBts=merged.hasBts||read.hasBts;
  if(!merged.votes&&read.votes)merged.votes=read.votes;
  if(!merged.nickname&&read.nickname)merged.nickname=read.nickname;
  if(!merged.participationAt&&read.participationAt){merged.participationAt=read.participationAt;merged.logDate=read.logDate;}
 }
 return merged;
}
const isCompleteCoogoongRead=read=>Boolean((read.hasApp||(read.hasApodoLabel&&read.hasFechaLabel))&&read.hasBts&&read.votes&&read.nickname&&read.participationAt);
// coogoong-parse-end

const showCoogoongNotice=text=>{const notice=$("armyCoogoongNotice");if(!notice)return;$("armyCoogoongNoticeText").textContent=text;notice.hidden=false;$("armyCoogoongNoticeClose")?.focus();};
const hideCoogoongNotice=()=>{const notice=$("armyCoogoongNotice");if(notice)notice.hidden=true;};
$("armyCoogoongNoticeClose")?.addEventListener("click",hideCoogoongNotice);
$("armyCoogoongNotice")?.addEventListener("click",event=>{if(event.target===event.currentTarget)hideCoogoongNotice();});
const setCoogoongUploading=uploading=>{const el=$("armyCoogoongUploading");if(el)el.hidden=!uploading;};
document.querySelectorAll('input[name="armyCoogoongCategory"]').forEach(input=>{
 input.addEventListener("change",()=>{
  if(!approvedCoogoongCertificate||!input.checked)return;
  approvedCoogoongCertificate.category=input.value;
 });
});
async function readCoogoongRegion(canvas,x0Ratio,y0Ratio,x1Ratio,y1Ratio,targetWidth,mode="contrast"){
 const x0=Math.max(0,Math.floor(canvas.width*x0Ratio)),y0=Math.max(0,Math.floor(canvas.height*y0Ratio));
 const x1=Math.min(canvas.width,Math.ceil(canvas.width*x1Ratio)),y1=Math.min(canvas.height,Math.ceil(canvas.height*y1Ratio));
 const sourceCropWidth=Math.max(1,x1-x0),sourceCropHeight=Math.max(1,y1-y0);
 const padding=24;
 const targetHeight=Math.max(1,Math.round(sourceCropHeight*(targetWidth/sourceCropWidth)));
 const crop=document.createElement("canvas");
 crop.width=targetWidth+padding*2;crop.height=targetHeight+padding*2;
 const cropCtx=crop.getContext("2d",{willReadFrequently:true});
 if(!cropCtx)throw new Error("No pudimos procesar tu certificado.");
 cropCtx.fillStyle="#fff";cropCtx.fillRect(0,0,crop.width,crop.height);
 cropCtx.imageSmoothingEnabled=true;cropCtx.imageSmoothingQuality="high";
 cropCtx.drawImage(canvas,x0,y0,sourceCropWidth,sourceCropHeight,padding,padding,targetWidth,targetHeight);
 const pixels=cropCtx.getImageData(0,0,crop.width,crop.height);
 for(let p=0;p<pixels.data.length;p+=4){
  const lum=.2126*pixels.data[p]+.7152*pixels.data[p+1]+.114*pixels.data[p+2];
  let value;
  if(mode==="binary")value=lum<195?0:255;
  else if(mode==="stretch")value=(lum-30)*255/200;
  else value=((lum/255-.5)*1.55+.5)*255*1.08;
  value=Math.max(0,Math.min(255,value));
  pixels.data[p]=value;pixels.data[p+1]=value;pixels.data[p+2]=value;pixels.data[p+3]=255;
 }
 cropCtx.putImageData(pixels,0,0);
 const read=await recognizeCertificateImage(crop,30000);
 return read?.data?.text||"";
}
function buildCoogoongCanvas(source,sourceWidth,sourceHeight,rotation){
 const scale=Math.max(1400,Math.min(2200,Math.max(sourceWidth,sourceHeight)))/Math.max(sourceWidth,sourceHeight);
 const canvas=document.createElement("canvas");
 canvas.width=Math.max(1,Math.round((rotation?sourceHeight:sourceWidth)*scale));
 canvas.height=Math.max(1,Math.round((rotation?sourceWidth:sourceHeight)*scale));
 const ctx=canvas.getContext("2d",{willReadFrequently:true});
 if(!ctx)throw new Error("No pudimos procesar tu certificado.");
 ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality="high";
 if(rotation===90){ctx.translate(canvas.width,0);ctx.rotate(Math.PI/2);ctx.drawImage(source,0,0,canvas.height,canvas.width);}
 else if(rotation===-90){ctx.translate(0,canvas.height);ctx.rotate(-Math.PI/2);ctx.drawImage(source,0,0,canvas.height,canvas.width);}
 else ctx.drawImage(source,0,0,canvas.width,canvas.height);
 return canvas;
}
$("armyCoogoongCertificate")?.addEventListener("change",async(event)=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 approvedCoogoongCertificate=null;$("armyCoogoongConfirmBlock").hidden=true;
 const clear=()=>{input.value="";};
 if(certificateOcrRunActive){showCoogoongNotice("Espera a que termine la subida anterior.");clear();return;}
 const category=document.querySelector('input[name="armyCoogoongCategory"]:checked')?.value||"";
 if(!category){showCoogoongNotice("Elige la categoría de tu certificado.");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){showCoogoongNotice("Usa una imagen JPG, PNG o WEBP.");clear();return;}
 let countryCode="";
 try{
  countryCode=await getArmyCountry("coogoong");
  if(!countryCode){
   $("armyEditProfileForm").hidden=false;$("armyEditProfilePanel").hidden=false;$("armyHomePanel").hidden=true;
   $("armyEditProfileToggle").setAttribute("aria-expanded","true");
   showCoogoongNotice("Selecciona tu país en Editar perfil para registrar tu certificado.");
   $("armyCountrySelect").focus({preventScroll:true});clear();return;
  }
 }catch(countryError){
  showCoogoongNotice("No pudimos comprobar tu país. Intenta de nuevo.");clear();return;
 }
 certificateOcrRunActive=true;input.disabled=true;
 setCoogoongUploading(true);
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const certificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  await setCertificateOcrMode(6,"");
  const attempts=[
   [0,0,1,.64,1400,"contrast"],
   [0,.68,1,1,1400,"contrast"],
   [.15,.02,.85,.17,1200,"binary"],
   [0,.68,1,1,2000,"binary"],
   [0,0,1,1,1600,"contrast"],
   [0,0,1,1,1600,"binary"],
   [0,0,1,.64,1400,"stretch"]
  ];
  const rotations=sourceWidth>sourceHeight?[90,0,-90]:[0];
  let parsed=null;
  for(const rotation of rotations){
   const canvas=buildCoogoongCanvas(source,sourceWidth,sourceHeight,rotation);
   const reads=[];
   for(const [x0Ratio,y0Ratio,x1Ratio,y1Ratio,targetWidth,mode] of attempts){
    reads.push(parseCoogoongCertificateText(await readCoogoongRegion(canvas,x0Ratio,y0Ratio,x1Ratio,y1Ratio,targetWidth,mode)));
    parsed=mergeCoogoongReads(reads);
    if(isCompleteCoogoongRead(parsed))break;
   }
   if(isCompleteCoogoongRead(parsed))break;
  }
  bitmap.close?.();
  if(!isCompleteCoogoongRead(parsed))throw new Error("No pudimos procesar tu certificado. Sube la imagen completa y nítida.");
  assertCertificateDay(parsed.logDate);
  approvedCoogoongCertificate={
   category,
   nickname:parsed.nickname,
   votes:parsed.votes,
   participationAt:parsed.participationAt,
   logDate:parsed.logDate,
   certificateHash,
   countryCode
  };
  $("armyCoogoongConfirmBlock").hidden=false;
 }catch(error){
  approvedCoogoongCertificate=null;$("armyCoogoongConfirmBlock").hidden=true;
  showCoogoongNotice(error.message||"No pudimos procesar tu certificado.");
 }finally{
  clear();input.disabled=false;certificateOcrRunActive=false;setCoogoongUploading(false);
 }
});
$("armyCoogoongForm")?.addEventListener("submit",async(event)=>{
 event.preventDefault();
 if(!currentUser||!approvedCoogoongCertificate){showCoogoongNotice("Primero sube tu certificado.");return;}
 const approved=approvedCoogoongCertificate;
 $("armyCoogoongSubmit").disabled=true;setCoogoongUploading(true);
 try{assertCertificateDay(approved.logDate);}catch(dayError){showCoogoongNotice(dayError.message);$("armyCoogoongSubmit").disabled=false;setCoogoongUploading(false);return;}
 try{
  const countryCode=await getArmyCountry("coogoong");
  if(!countryCode)throw new Error("Selecciona tu país en Editar perfil para registrar tu certificado.");
  const {error}=await supabase.from("army_coogoong_certificates").insert({
   user_id:currentUser.id,
   category:approved.category,
   nickname:approved.nickname,
   votes:approved.votes,
   participation_at:approved.participationAt,
   log_date:approved.logDate,
   certificate_sha256:approved.certificateHash,
   country_code:countryCode
  });
  if(error){
   if(error.code==="23505")throw new Error("Este certificado ya fue registrado.");
   if(isCertificateDayError(error))throw new Error("Este certificado ya no se puede registrar.");
   if(isCoogoongStorageMissing(error)||isCoogoongCategoryMissing(error))throw new Error("El registro aún no está activado.");
   throw error;
  }
  approvedCoogoongCertificate=null;
  $("armyCoogoongConfirmBlock").hidden=true;$("armyCoogoongCertificate").value="";
  showCoogoongNotice("Gracias por votar por BTS, ten un lindo día");
  await loadCoogoong();await loadCertificateHistory();
 }catch(error){
  showCoogoongNotice(error.message||"No pudimos guardar tu registro.");
 }finally{
  $("armyCoogoongSubmit").disabled=false;setCoogoongUploading(false);
 }
});

// whosfan-parse-start
function parseWhosfanCertificateText(text){
 const source=String(text||"");
 const normalized=source.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const upper=normalized.toUpperCase();
 const spacedUpper=upper.replace(/[^A-Z0-9]+/g," ").replace(/\s+/g," ").trim();
 const compact=upper.toLowerCase().replace(/0/g,"o").replace(/[^a-z]/g,"");
 const hasWhosfan=/WHOSFAN\s*2[.,]0/.test(upper)||compact.includes("whosfan");
 const hasBts=/\bBTS\b/.test(upper)||spacedUpper.split(" ").includes("BTS");
 const hasMisVotos=/MIS\s+VOTOS?\b/.test(upper);
 const hasVotasteLabel=/VOTASTE\s+EL\b/.test(upper);
 const hasNombreLabel=/\bNOMBRE\b/.test(upper);
 const hasEmitidoLabel=/EMITIDO\s+EL\b/.test(upper);
 let category=null;
 if(spacedUpper.includes("FORBES KOREA")||spacedUpper.includes("BEST K POP ARTIST"))category="forbes_korea_best_kpop_artist";
 else if(spacedUpper.includes("GLOBAL POPULAR ARTIST"))category="global_popular_artist";
 else if(/HANTEO TOP 1[0O]\b/.test(spacedUpper))category="hanteo_top_10";
 const votesMatch=normalized.match(/([\d][\d.,]{0,9})\s*v[o0]t[o0]s?\b/i);
 const votesValue=votesMatch?parseInt(votesMatch[1].replace(/[.,]/g,""),10):null;
 const dateTimeMatch=normalized.match(/\b(\d{2}|\d{4})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(\d{1,2})[ \t]+(\d{1,2})\s*[:;.]\s*(\d{2})(?:\s*[:;.]\s*(\d{2}))?(?:[ \t]+([A-Za-z0-9][A-Za-z0-9._-]{1,59}))?/);
 let votedAt=null,logDate=null,nickname="";
 if(dateTimeMatch){
  const rawYear=+dateTimeMatch[1],year=rawYear<100?2000+rawYear:rawYear;
  const month=+dateTimeMatch[2],day=+dateTimeMatch[3],hour=+dateTimeMatch[4],minute=+dateTimeMatch[5],second=+(dateTimeMatch[6]||"00");
  if(year>=2024&&year<=2030&&month>=1&&month<=12&&day>=1&&day<=31&&hour<=23&&minute<=59&&second<=59){
   const localDate=new Date(year,month-1,day,hour,minute,second);
   if(localDate.getFullYear()===year&&localDate.getMonth()===month-1&&localDate.getDate()===day&&localDate.getTime()<=Date.now()+36*60*60*1000){
    const pad=value=>String(value).padStart(2,"0");
    logDate=kstDateString(localDate);
    votedAt=localDate.toISOString();
   }
  }
  nickname=dateTimeMatch[7]||"";
 }
 if(!nickname){
  const nicknameMatch=normalized.match(/\bnombre\s*[:\-]?[ \t]*\r?\n[ \t]*([A-Za-z0-9][A-Za-z0-9._-]{1,59})\b/i)
   ||normalized.match(/\bnombre\s*[:\-][ \t]*([A-Za-z0-9][A-Za-z0-9._-]{1,59})\b/i);
  if(nicknameMatch)nickname=nicknameMatch[1];
 }
 if(!nickname){
  const lines=normalized.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const labelIndex=lines.findIndex(line=>/^nombre$/i.test(line));
  if(labelIndex>=0&&lines[labelIndex+1])nickname=lines[labelIndex+1].split(/\s+/)[0];
 }
 nickname=String(nickname||"").replace(/[^A-Za-z0-9._-]/g,"").slice(0,60);
 if(["bts","este","emitido","mis","nombre","votaste","votos"].includes(nickname.toLowerCase()))nickname="";
 const issuedMatch=normalized.match(/emitido\s+el\s*:?\s*(\d{4})\s*[.\-/]\s*(\d{1,2})\s*[.\-/]\s*(\d{1,2})/i);
 let issuedDate=null;
 if(issuedMatch){
  const year=+issuedMatch[1],month=+issuedMatch[2],day=+issuedMatch[3];
  if(year>=2024&&year<=2030&&month>=1&&month<=12&&day>=1&&day<=31){
   const pad=value=>String(value).padStart(2,"0");
   issuedDate=year+"-"+pad(month)+"-"+pad(day);
  }
 }
 return {
  hasWhosfan,hasBts,hasMisVotos,hasVotasteLabel,hasNombreLabel,hasEmitidoLabel,category,
  votes:(votesValue&&votesValue>=1&&votesValue<=1000000)?votesValue:null,
  nickname:(nickname.replace(/[^A-Za-z0-9]/g,"").length>=2)?nickname:"",
  votedAt,logDate,issuedDate
 };
}
function mergeWhosfanReads(reads){
 const merged={hasWhosfan:false,hasBts:false,hasMisVotos:false,hasVotasteLabel:false,hasNombreLabel:false,hasEmitidoLabel:false,category:null,votes:null,nickname:"",votedAt:null,logDate:null,issuedDate:null};
 for(const read of reads){
  merged.hasWhosfan=merged.hasWhosfan||read.hasWhosfan;
  merged.hasBts=merged.hasBts||read.hasBts;
  merged.hasMisVotos=merged.hasMisVotos||read.hasMisVotos;
  merged.hasVotasteLabel=merged.hasVotasteLabel||read.hasVotasteLabel;
  merged.hasNombreLabel=merged.hasNombreLabel||read.hasNombreLabel;
  merged.hasEmitidoLabel=merged.hasEmitidoLabel||read.hasEmitidoLabel;
  if(!merged.category&&read.category)merged.category=read.category;
  if(!merged.votes&&read.votes)merged.votes=read.votes;
  if(!merged.nickname&&read.nickname)merged.nickname=read.nickname;
  if(!merged.votedAt&&read.votedAt){merged.votedAt=read.votedAt;merged.logDate=read.logDate;}
  if(!merged.issuedDate&&read.issuedDate)merged.issuedDate=read.issuedDate;
 }
 return merged;
}
const isCompleteWhosfanRead=read=>Boolean((read.hasWhosfan||(read.hasVotasteLabel&&read.hasNombreLabel&&read.hasEmitidoLabel))&&read.hasBts&&read.votes&&read.nickname&&read.votedAt&&read.issuedDate);
// whosfan-parse-end

const showWhosfanNotice=text=>{const notice=$("armyWhosfanNotice");if(!notice)return;$("armyWhosfanNoticeText").textContent=text;notice.hidden=false;$("armyWhosfanNoticeClose")?.focus();};
const hideWhosfanNotice=()=>{const notice=$("armyWhosfanNotice");if(notice)notice.hidden=true;};
$("armyWhosfanNoticeClose")?.addEventListener("click",hideWhosfanNotice);
$("armyWhosfanNotice")?.addEventListener("click",event=>{if(event.target===event.currentTarget)hideWhosfanNotice();});
const setWhosfanUploading=uploading=>{const el=$("armyWhosfanUploading");if(el)el.hidden=!uploading;};
document.querySelectorAll('input[name="armyWhosfanCategory"]').forEach(input=>{
 input.addEventListener("change",()=>{
  if(!approvedWhosfanCertificate||!input.checked)return;
  approvedWhosfanCertificate.category=input.value;
 });
});
$("armyWhosfanCertificate")?.addEventListener("change",async(event)=>{
 const input=event.target,file=input.files?.[0];if(!file)return;
 approvedWhosfanCertificate=null;$("armyWhosfanConfirmBlock").hidden=true;
 const clear=()=>{input.value="";};
 if(certificateOcrRunActive){showWhosfanNotice("Espera a que termine la subida anterior.");clear();return;}
 const selectedCategory=document.querySelector('input[name="armyWhosfanCategory"]:checked')?.value||"";
 if(!selectedCategory){showWhosfanNotice("Elige la categoría de tu certificado.");clear();return;}
 if(!["image/jpeg","image/png","image/webp"].includes(file.type)){showWhosfanNotice("Usa una imagen JPG, PNG o WEBP.");clear();return;}
 let countryCode="";
 try{
  countryCode=await getArmyCountry("Whosfan");
  if(!countryCode){
   $("armyEditProfileForm").hidden=false;$("armyEditProfilePanel").hidden=false;$("armyHomePanel").hidden=true;
   $("armyEditProfileToggle").setAttribute("aria-expanded","true");
   showWhosfanNotice("Selecciona tu país en Editar perfil para registrar tu certificado.");
   $("armyCountrySelect").focus({preventScroll:true});clear();return;
  }
 }catch(countryError){
  showWhosfanNotice("No pudimos comprobar tu país. Intenta de nuevo.");clear();return;
 }
 certificateOcrRunActive=true;input.disabled=true;
 setWhosfanUploading(true);
 try{
  const digest=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
  const certificateHash=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,"0")).join("");
  let bitmap=null,bitmapUrl=null;
  try{if(typeof createImageBitmap==="function")bitmap=await createImageBitmap(file);}catch(_){}
  if(!bitmap){bitmapUrl=URL.createObjectURL(file);bitmap=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve({width:image.naturalWidth,height:image.naturalHeight,image,close(){URL.revokeObjectURL(bitmapUrl);}});image.onerror=()=>reject(new Error("El navegador no pudo abrir esta imagen. Prueba guardarla como JPG o PNG."));image.src=bitmapUrl;});}
  const source=bitmap.image||bitmap,sourceWidth=bitmap.width,sourceHeight=bitmap.height;
  await setCertificateOcrMode(6,"");
  const attempts=[
   [0,0,1,.16,1400,"binary"],
   [0,.48,1,.70,1400,"contrast"],
   [0,.68,1,1,2000,"binary"],
   [0,0,1,1,1600,"binary"],
   [0,.68,1,1,1600,"stretch"],
   [.48,.70,1,.84,1400,"binary"],
   [0,0,1,.16,1400,"contrast"],
   [0,0,1,1,1600,"contrast"]
  ];
  const rotations=sourceWidth>sourceHeight?[90,0,-90]:[0];
  let parsed=null;
  for(const rotation of rotations){
   const canvas=buildCoogoongCanvas(source,sourceWidth,sourceHeight,rotation);
   const reads=[];
   for(const [x0Ratio,y0Ratio,x1Ratio,y1Ratio,targetWidth,mode] of attempts){
    reads.push(parseWhosfanCertificateText(await readCoogoongRegion(canvas,x0Ratio,y0Ratio,x1Ratio,y1Ratio,targetWidth,mode)));
    parsed=mergeWhosfanReads(reads);
    if(isCompleteWhosfanRead(parsed))break;
   }
   if(isCompleteWhosfanRead(parsed))break;
  }
  bitmap.close?.();
  if(!isCompleteWhosfanRead(parsed))throw new Error("No pudimos procesar tu certificado. Sube la imagen completa y nítida.");
  assertCertificateDay(parsed.logDate);
  const category=parsed.category||selectedCategory;
  document.querySelectorAll('input[name="armyWhosfanCategory"]').forEach(option=>{option.checked=option.value===category;});
  approvedWhosfanCertificate={
   category,
   nickname:parsed.nickname,
   votes:parsed.votes,
   votedAt:parsed.votedAt,
   logDate:parsed.logDate,
   issuedDate:parsed.issuedDate,
   certificateHash,
   countryCode
  };
  $("armyWhosfanConfirmBlock").hidden=false;
 }catch(error){
  approvedWhosfanCertificate=null;$("armyWhosfanConfirmBlock").hidden=true;
  showWhosfanNotice(error.message||"No pudimos procesar tu certificado.");
 }finally{
  clear();input.disabled=false;certificateOcrRunActive=false;setWhosfanUploading(false);
 }
});
$("armyWhosfanForm")?.addEventListener("submit",async(event)=>{
 event.preventDefault();
 if(!currentUser||!approvedWhosfanCertificate){showWhosfanNotice("Primero sube tu certificado.");return;}
 const approved=approvedWhosfanCertificate;
 $("armyWhosfanSubmit").disabled=true;setWhosfanUploading(true);
 try{assertCertificateDay(approved.logDate);}catch(dayError){showWhosfanNotice(dayError.message);$("armyWhosfanSubmit").disabled=false;setWhosfanUploading(false);return;}
 try{
  const countryCode=await getArmyCountry("Whosfan");
  if(!countryCode)throw new Error("Selecciona tu país en Editar perfil para registrar tu certificado.");
  const {error}=await supabase.from("army_whosfan_certificates").insert({
   user_id:currentUser.id,
   category:approved.category,
   nickname:approved.nickname,
   votes:approved.votes,
   voted_at:approved.votedAt,
   log_date:approved.logDate,
   certificate_sha256:approved.certificateHash,
   country_code:countryCode
  });
  if(error){
   if(error.code==="23505")throw new Error("Este certificado ya fue registrado.");
   if(isCertificateDayError(error))throw new Error("Este certificado ya no se puede registrar.");
   if(isWhosfanStorageMissing(error))throw new Error("El registro aún no está activado.");
   throw error;
  }
  approvedWhosfanCertificate=null;
  $("armyWhosfanConfirmBlock").hidden=true;$("armyWhosfanCertificate").value="";
  showWhosfanNotice("Gracias por votar por BTS, ten un lindo día");
  await loadWhosfan();await loadCertificateHistory();
 }catch(error){
  showWhosfanNotice(error.message||"No pudimos guardar tu registro.");
 }finally{
  $("armyWhosfanSubmit").disabled=false;setWhosfanUploading(false);
 }
});

fillCountryOptions();
const {data:{session}}=await supabase.auth.getSession();
if(session){try{await showSession(session);}catch(e){await supabase.auth.signOut();message("armyAuthMessage","No pudimos cargar tu perfil. Intenta iniciar sesión otra vez.");}}
