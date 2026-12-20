import React, {useEffect,useState} from "react";
import {Link, Navigate, useLocation,useNavigate} from "react-router-dom";
import {byPath,screens} from "./routes.jsx";
import {ModalSurface} from "./components/DesignScreen.jsx";

const routes = {
  "training dashboard":"/security/dashboard",
  "employees & access":"/security/accounts",
  "training progress":"/security/training-progress",
  "campaigns":"/security/campaigns",
  "template library":"/security/templates",
  "ai security center":"/security/ai-center",
  "sender investigation":"/security/sender-investigation",
  "ai comparison":"/security/ai-comparison",
  "ai evaluation":"/security/ai-evaluation",
  "email settings":"/security/email-settings",
  "email & integrations":"/security/email-settings",
  "my dashboard":"/employee/dashboard",
  "email security":"/employee/email-security",
  "sender results":"/employee/sender-results",
  "my training":"/employee/training",
  "team dashboard":"/manager/dashboard",
};
const dialogRoutes={
  "create campaign":"/dialogs/create-campaign",
  "add registered user":"/dialogs/register-account",
  "assign training":"/dialogs/assign-training",
  "add template":"/dialogs/add-template",
  "edit template":"/dialogs/add-template",
  "add test message":"/dialogs/test-message",
  "add labelled message":"/dialogs/labelled-message",
};
const dialogParents={
  "/dialogs/create-campaign":"/security/campaigns",
  "/dialogs/register-account":"/security/accounts",
  "/dialogs/assign-training":"/security/training-progress",
  "/dialogs/add-template":"/security/templates",
  "/dialogs/test-message":"/security/ai-comparison",
  "/dialogs/labelled-message":"/security/ai-evaluation",
};
const titles = {"/security/campaigns/active":"A password worth protecting","/security/campaigns/scheduled":"Your next delivery","/security/campaigns/paused":"The invoice that wasn’t","/security/campaigns/completed":"Think before you share"};
function campaignTarget(context="") {
  const c=context.toLowerCase();
  if(c.includes("invoice")||c.includes("paused"))return "/security/campaigns/paused";
  if(c.includes("delivery")||c.includes("scheduled"))return "/security/campaigns/scheduled";
  if(c.includes("think before")||c.includes("completed"))return "/security/campaigns/completed";
  return "/security/campaigns/active";
}
function downloadCSV(path) {
  const content=path.includes("evaluation")?"metric,value\nmode,sample preview\nstatus,no live results\n":"type,status\nreport,preview only\n";
  const url=URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8;"}));
  const a=document.createElement("a");a.href=url;a.download="hookblocker-preview.csv";a.click();URL.revokeObjectURL(url);
}
function ScreenIndex(){
  return <main className="demo-panel">
    <h1>Hook Blocker — Screen index</h1>
    <p>All original Figma frames, available as independent routes.</p>
    {["Login","Employee","Security team","Manager","Dialogs"].map(group=>{
      const list=screens.filter(s=>group==="Login"?s.path.startsWith("/login/"):group==="Employee"?s.path.startsWith("/employee/"):group==="Manager"?s.path.startsWith("/manager/"):group==="Security team"?s.path.startsWith("/security/"):s.dialog);
      return <section key={group}><h2>{group}</h2><ul>{list.map(s=><li key={s.path}><Link style={{color:"#e9afd0"}} to={s.path}>{s.name}</Link></li>)}</ul></section>
    })}
  </main>;
}
export default function App(){
  const navigate=useNavigate(),location=useLocation();
  const path=location.pathname;
  const current=byPath[path];
  const [modal,setModal]=useState(null);
  const [showTemplate,setShowTemplate]=useState(false);
  const [info,setInfo]=useState(null);
  const [toast,setToast]=useState("");
  const [items,setItems]=useState([]);
  useEffect(()=>{setModal(null);setShowTemplate(false);setInfo(null);window.scrollTo(0,0);document.title=current?current.name+" · Hook Blocker":"Hook Blocker"},[path]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),4500);return()=>clearTimeout(t)},[toast]);
  if(path==="/")return <Navigate to="/login/employee" replace/>;
  if(path==="/screens")return <ScreenIndex/>;
  if(!current)return <Navigate to="/login/employee" replace/>;
  const role=path.startsWith("/employee")||path==="/login/employee"?"employee":path.startsWith("/manager")||path==="/login/manager"?"manager":"security";
  const dashboard=role==="employee"?"/employee/dashboard":role==="manager"?"/manager/dashboard":"/security/dashboard";
  const onClose=()=> {
    if(modal){setModal(null);return}
    if(current.dialog){navigate(dialogParents[path]||"/security/dashboard");return}
    if(path.endsWith("/details")){navigate("/security/campaigns/scheduled");return}
    if(location.search){navigate(path);return}
    setShowTemplate(false);setInfo(null);
  };
  function notice(title,message){setInfo({title,message});}
  function handle(node,fields={},sourcePath=path){
    const label=(node.label||"").trim();
    const key=label.toLowerCase();
    const context=(node.context||"").toLowerCase();
    const isLogin=path.startsWith("/login/");
    if(key==="close dialog"||key==="cancel"||key==="×"){onClose();return}
    if(key==="sign out"){navigate("/login/"+role);setToast("Signed out of the demo.");return}
    if(isLogin){
      if(key==="employee"){navigate("/login/employee");return}
      if(key==="security team"){navigate("/login/security");return}
      if(key==="manager"){navigate("/login/manager");return}
      if(key==="sign in"){navigate(dashboard);setToast("Signed in to the frontend demo.");return}
      if(key==="hookblocker"){navigate("/login/employee");return}
      if(key==="account access"||key==="need access?"){notice("Account access","This is a frontend demo. Select a portal, then sign in. In a connected system, your security team would register your work email.");return}
      if(key==="demo account details"){notice("Demo account details","The design includes a prefilled demo email and demo password. No real authentication is performed; the Sign in button opens the selected role.");return}
    }
    if(dialogRoutes[key]){setInfo(null);setModal(dialogRoutes[key]);return}
    if(key==="hookblocker"){navigate(dashboard);return}
    if(key==="my profile"||key==="notifications"){
      notice(key==="my profile"?"My profile":"Notifications",key==="my profile"?`You are using the ${role} portal in preview mode. Account information is not connected to a server.`:"No new notifications in this frontend demo.");return;
    }
    if(/^ai security center(?: \d+)?$/.test(key)){navigate("/security/ai-center");return}
    if(key==="all accounts"||key==="manage employee mailboxes"){navigate("/security/accounts");return}
    if(key==="view"&&path==="/security/accounts"){navigate("/security/accounts/view");return}
    if(key==="analytics"){navigate("/security/campaigns/analytics");return}
    if(key==="board"){navigate("/security/campaigns");return}
    if(key==="all campaigns"){navigate("/security/campaigns");return}
    if(key==="open"){navigate(campaignTarget(context));return}
    if(key==="pause campaign"){navigate("/security/campaigns/paused");setToast("Campaign paused in the demo.");return}
    if(key==="activate campaign"){navigate("/security/campaigns/active");setToast("Campaign activated in the demo.");return}
    if(key==="complete campaign"){navigate("/security/campaigns/completed");setToast("Campaign completed in the demo.");return}
    if(key==="edit"&&path.includes("campaigns")){setModal("/dialogs/create-campaign");return}
    if(key==="details"&&path.includes("campaigns")){
      if(path.includes("scheduled"))navigate("/security/campaigns/scheduled/details");
      else notice("Campaign progress",node.context?.trim()||"Sample campaign participant progress. No live employee information is retrieved.");return;
    }
    if(key==="all templates"){navigate("/security/templates");return}
    if(key==="campaign templates"){navigate("/security/templates/campaigns");return}
    if(key==="training templates"){navigate("/security/templates/training");return}
    if(key==="view template"){
      if(context.includes("report with confidence")) {
        if(path!=="/security/templates"){navigate("/security/templates?preview=1");}else setShowTemplate(true);
      } else notice("Template preview",node.context?.replace(/View template/g,"").trim()||"Reusable campaign or training template.");
      return;
    }
    if(key==="preview as employee"){notice("Employee preview","This is a sample training lesson, displayed locally. No assignment is sent.");return}
    if(key==="live experiments"){navigate("/security/ai-comparison");return}
    if(key==="sample preview"){navigate("/security/ai-evaluation");return}
    if(key==="run comparison"||key==="generate sample comparison"){notice("Comparison preview","This frontend does not call AI models. The AI Evaluation screen contains the sample results from Figma.");if(key==="run comparison")setToast("No live API calls made.");return}
    if(key==="view all") {
      if(context.includes("report"))navigate(role==="employee"?"/employee/email-security":"/security/ai-center");
      else if(context.includes("employee"))navigate("/security/accounts");
      else navigate(role==="employee"?"/employee/training":"/security/training-progress");
      return;
    }
    if(key==="view training"){navigate(role==="employee"?"/employee/training":"/security/training-progress");return}
    if(key==="analyze email"){navigate("/employee/email-security");return}
    if(key==="preview email"||key==="preview assignment email"){
      notice("Preview only",Object.entries(fields).filter(([k])=>!k.toLowerCase().includes("password")).map(([k,v])=>`${k}: ${v}`).join("\n")||"Enter the form details to preview them. No email is sent.");return;
    }
    if(key==="send test to my email"){setToast("Demo only — no email was sent.");return}
    if(key==="refresh status"||key==="refresh connections"){setToast("Preview mode: no server connection.");return}
    if(key==="export reports"||key==="export results csv"){downloadCSV(path);setToast("Sample CSV downloaded.");return}
    if(key==="save settings"){setToast("Settings updated locally for this preview.");return}
    if(key==="open date picker"){setToast("Click the date input to choose a date.");return}
    if(["save draft","register account","assign & send email","save template","save message","save"].includes(key)){
      const safeEntry=Object.entries(fields).find(([k,v])=>/(name|subject|title)/i.test(k)&&! /password/i.test(k)&&typeof v==="string"&&v.trim());
      const name=safeEntry?.[1]||({"save draft":"Untitled campaign","register account":"New account","assign & send email":"Training assignment","save template":"New template","save message":"Test message","save":"Labelled message"}[key]);
      const target=dialogParents[sourcePath]||dialogParents[modal]||path;
      setItems(prev=>[...prev,{title:name,route:target,type:key}]);
      onClose();setToast("Saved in this browser session. No email was sent.");return;
    }
    if(routes[key]){navigate(routes[key]);return}
    if(key.includes("diagnostic")){notice("Connection diagnostics","The frontend is running without a backend. Integration status is not available.");return}
    if(node.href?.includes("/dashboard/")){navigate(dashboard);return}
    notice(label||"Preview","This control belongs to the supplied Figma design. Its server-side behavior is outside the frontend demo.");
  }
  const Page=current.Component;
  const Modal=modal&&byPath[modal]?.Component;
  const directDialog=current.dialog;
  const recent=items.filter(x=>x.route===path);
  const overlay=path.endsWith("/details")||showTemplate||new URLSearchParams(location.search).get("preview")==="1";
  const closeOverlay=()=>{if(location.search)navigate(path);else onClose()};
  return <>
    {directDialog ? <ModalSurface onClose={onClose} label={current.name}><Page key={path} embedded onAction={(n,f)=>handle(n,f,path)}/></ModalSurface> :
      <Page key={path} onAction={handle} showOverlay={overlay} onClose={closeOverlay}/>}
    {!directDialog&&recent.length>0&&<section className="demo-panel" aria-label="Local preview records"><h3>Session preview records</h3><ul>{recent.map((item,i)=><li key={i}>{item.title} <small>· Draft / local only</small></li>)}</ul></section>}
    {Modal&&<ModalSurface onClose={onClose} label={byPath[modal].name}><Modal embedded onAction={(n,f)=>handle(n,f,modal)}/></ModalSurface>}
    {info&&<ModalSurface onClose={()=>setInfo(null)} label={info.title}><div className="simple-dialog"><h2>{info.title}</h2><p style={{whiteSpace:"pre-line"}}>{info.message}</p><div className="actions"><button onClick={()=>setInfo(null)}>Close</button></div></div></ModalSurface>}
    {toast&&<div className="toast" role="status">{toast}<button aria-label="Dismiss message" onClick={()=>setToast("")}>×</button></div>}
  </>;
}
