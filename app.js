const STORAGE_KEY = "resq_ai_incidents_v1";
const units = [
  {id:"DEMO-01",name:"Response Unit 01",status:"Available",area:"North zone"},
  {id:"DEMO-02",name:"Response Unit 02",status:"Assigned (simulation)",area:"Central zone"},
  {id:"DEMO-03",name:"Response Unit 03",status:"Available",area:"South zone"}
];

const seed = [
  {id:"RQ-1001",createdAt:new Date(Date.now()-1000*60*32).toISOString(),location:"Near Central Bus Stand, Coimbatore",incidentType:"Two-wheeler crash",peopleAffected:"2",condition:"serious",description:"Fictional sample report for demonstration.",priority:"High",reason:"A serious injury was reported; urgent human review is suggested.",status:"Needs review",unit:"Not assigned"},
  {id:"RQ-1002",createdAt:new Date(Date.now()-1000*60*85).toISOString(),location:"Avinashi Road, Coimbatore",incidentType:"Pedestrian incident",peopleAffected:"1",condition:"unknown",description:"Fictional sample report; details incomplete.",priority:"Review",reason:"Condition is unknown; a human should verify the report.",status:"New",unit:"Not assigned"}
];

let incidents = loadIncidents();
const $ = (selector) => document.querySelector(selector);

function loadIncidents(){
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : seed;
  } catch { return seed; }
}
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents)); }
function escapeHtml(value){
  return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function makeId(){ return "RQ-" + Date.now().toString().slice(-7); }
function suggestPriority(condition, people){
  // Transparent demonstration rules, not a medical triage algorithm.
  if(condition === "unresponsive") return {priority:"Critical",reason:"A person is reported unresponsive; immediate professional review is suggested."};
  if(condition === "serious") return {priority:"High",reason:"A serious injury is reported; urgent professional review is suggested."};
  if(condition === "unknown" || people === "unknown") return {priority:"Review",reason:"Important information is unknown; human verification is required."};
  if(people === "4" || people === "5") return {priority:"Review",reason:"Multiple people may be affected; human verification is suggested."};
  return {priority:"Standard",reason:"No serious injury was selected in this demo report; this is not a safety determination."};
}
function showToast(message){
  const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
  window.setTimeout(()=>toast.classList.remove("show"),2600);
}
function priorityClass(priority){ return priority.toLowerCase()==="review"?"medium":priority.toLowerCase(); }
function formatDate(value){ return new Date(value).toLocaleString([], {dateStyle:"medium",timeStyle:"short"}); }

function render(){
  $("#statTotal").textContent=incidents.length;
  $("#statUrgent").textContent=incidents.filter(x=>["High","Critical"].includes(x.priority)).length;
  $("#statProgress").textContent=incidents.filter(x=>x.status==="In progress").length;
  $("#statUnits").textContent=units.filter(x=>x.status==="Available").length;
  $("#emptyState").hidden=incidents.length>0;
  $("#incidentList").innerHTML=incidents.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).map(item=>`
    <article class="incident-card">
      <div class="incident-main">
        <h3>${escapeHtml(item.id)} · ${escapeHtml(item.incidentType)}</h3>
        <div class="incident-meta"><span>📍 ${escapeHtml(item.location)}</span><span>${escapeHtml(formatDate(item.createdAt))}</span><span>${escapeHtml(item.peopleAffected)} affected</span></div>
        <div style="display:flex;gap:7px;margin-top:10px;flex-wrap:wrap">
          <span class="tag ${priorityClass(item.priority)}">${escapeHtml(item.priority)} suggestion</span>
          <span class="tag status">${escapeHtml(item.status)}</span>
        </div>
      </div>
      <div class="incident-actions">
        <button class="button button-outline" data-action="details" data-id="${escapeHtml(item.id)}">Details</button>
        <button class="button button-outline" data-action="map" data-id="${escapeHtml(item.id)}">Map search</button>
        <button class="button button-primary" data-action="advance" data-id="${escapeHtml(item.id)}">Update status</button>
      </div>
    </article>`).join("");
  $("#resourceList").innerHTML=units.map(unit=>`
    <article class="resource-card"><h3>${escapeHtml(unit.name)}</h3><p>Unit ID: ${escapeHtml(unit.id)}</p><p>Demo area: ${escapeHtml(unit.area)}</p><span class="tag ${unit.status==="Available"?"low":"medium"}">${escapeHtml(unit.status)}</span></article>`).join("");
}
function switchTab(name){
  document.querySelectorAll(".tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.tab===name));
  document.querySelectorAll(".panel").forEach(panel=>panel.classList.toggle("active",panel.id===name));
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>switchTab(btn.dataset.tab)));

$("#incidentForm").addEventListener("submit",event=>{
  event.preventDefault();
  const form=new FormData(event.currentTarget);
  const location=String(form.get("location")).trim();
  const incidentType=String(form.get("incidentType"));
  const peopleAffected=String(form.get("peopleAffected"));
  const condition=String(form.get("condition"));
  if(!location||!incidentType||!peopleAffected||!condition){showToast("Please complete all required fields.");return;}
  const suggestion=suggestPriority(condition,peopleAffected);
  incidents.unshift({
    id:makeId(),createdAt:new Date().toISOString(),location,incidentType,peopleAffected,condition,
    description:String(form.get("description")||"").trim(),priority:suggestion.priority,reason:suggestion.reason,
    status:"New",unit:"Not assigned"
  });
  save();render();event.currentTarget.reset();switchTab("overview");
  showToast("Fictional demo report saved successfully.");
});

$("#incidentList").addEventListener("click",event=>{
  const button=event.target.closest("button[data-action]"); if(!button)return;
  const item=incidents.find(x=>x.id===button.dataset.id); if(!item)return;
  if(button.dataset.action==="map"){
    window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(item.location),"_blank","noopener");
  } else if(button.dataset.action==="details"){
    $("#dialogContent").innerHTML=`<div class="detail-content">
      <p><strong>Report ID:</strong> ${escapeHtml(item.id)}</p>
      <p><strong>Location:</strong> ${escapeHtml(item.location)}</p>
      <p><strong>Incident:</strong> ${escapeHtml(item.incidentType)}</p>
      <p><strong>People reported affected:</strong> ${escapeHtml(item.peopleAffected)}</p>
      <p><strong>Reported condition:</strong> ${escapeHtml(item.condition)}</p>
      <p><strong>Priority suggestion:</strong> ${escapeHtml(item.priority)}</p>
      <p><strong>Reason:</strong> ${escapeHtml(item.reason)}</p>
      <p><strong>Status:</strong> ${escapeHtml(item.status)}</p>
      <p><strong>Simulated unit:</strong> ${escapeHtml(item.unit)}</p>
      <p><strong>Description:</strong> ${escapeHtml(item.description||"None supplied")}</p>
      <p><strong>Created:</strong> ${escapeHtml(formatDate(item.createdAt))}</p>
    </div>`;
    $("#detailDialog").showModal();
  } else if(button.dataset.action==="advance"){
    const states=["New","Needs review","In progress","Resolved (demo)"];
    const next=states[(states.indexOf(item.status)+1)%states.length];
    item.status=next;
    if(next==="In progress" && item.unit==="Not assigned") item.unit="Response Unit 01 (simulated)";
    if(next==="Resolved (demo)") item.unit="Demo assignment closed";
    save();render();showToast("Demo status changed to: "+next);
  }
});
$("#closeDialog").addEventListener("click",()=>$("#detailDialog").close());
$("#detailDialog").addEventListener("click",event=>{if(event.target===$("#detailDialog"))$("#detailDialog").close();});
$("#downloadCsv").addEventListener("click",()=>{
  const columns=["id","createdAt","location","incidentType","peopleAffected","condition","description","priority","reason","status","unit"];
  const quote=value=>'"'+String(value??"").replace(/"/g,'""')+'"';
  const csv=[columns.join(","),...incidents.map(item=>columns.map(key=>quote(item[key])).join(","))].join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);const link=document.createElement("a");
  link.href=url;link.download="resq-ai-demo-reports.csv";link.click();URL.revokeObjectURL(url);
});
$("#resetDemo").addEventListener("click",()=>{
  if(!confirm("Reset all browser demo reports to the original fictional sample data?"))return;
  incidents=seed.map(item=>({...item}));save();render();showToast("Demo data reset.");
});
render();
