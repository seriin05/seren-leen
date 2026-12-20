import React, { createContext, useContext, useEffect, useState } from "react";

const InteractionContext = createContext(null);
const px = (v) => typeof v === "number" ? v + "px" : v;

const choiceOptions = {
  "Assigned role": ["Employee", "Security Team", "Manager"],
  "Department": ["Engineering", "Finance", "Operations", "Human Resources", "IT"],
  "Target group": ["All employees", "Engineering", "Finance", "Operations"],
  "Start from a template": ["Write a new email", "Password reset alert", "Delivery notification", "Shared document", "Invoice payment request"],
  "Follow-up training": ["No automatic follow-up", "Spot the red flags", "Look beyond the sender", "Safer links, smarter clicks", "Protect your credentials"],
  "Save or send": ["Save draft — do not send", "Schedule (demo only)"],
  "Account setup": ["Temporary password — employee changes it at first sign-in", "Invite account (demo only)"],
  "Reference label": ["Phishing", "Spam", "Legitimate"],
  "Data split": ["Test", "Validation", "Training"],
  "Comparison mode": ["Single analysis — compare models", "Repeated tests (demo only)"],
  "Filter AI result": ["All results", "Phishing", "Spam", "Legitimate"],
  "Template type": ["Campaign", "Training"],
  "Training module": ["Spot the red flags", "Look beyond the sender", "Safer links, smarter clicks", "Protect your credentials", "Report with confidence"],
  "Employee": ["All employees", "Demo Employee"],
};
function selectOptions(node) {
  const found = Object.entries(choiceOptions).find(([key]) => node.label?.toLowerCase().includes(key.toLowerCase()));
  return [...new Set([node.value || "Select an option", ...(found?.[1] || [])])];
}

function NativeInput({node}) {
  const ctx = useContext(InteractionContext);
  const isSearch = node.inputType === "search" || /^(search|find a)/i.test(node.value);
  const isDate = node.inputType === "date";
  const initial = isSearch ? "" : isDate ? node.value.replace(/ /g,"").replace(/(\d\d)\/(\d\d)\/(\d{4})/,"$3-$1-$2") : node.value;
  const isPlaceholder = isSearch || /at least|your-domain|your-simulation-domain/i.test(node.value);
  const [value,setValue] = useState(isPlaceholder ? "" : initial || "");
  const [checked,setChecked] = useState(false);
  const change = (event) => {
    setValue(event.target.value);
    ctx.setField(node.label || node.id,event.target.value);
    if (isSearch) ctx.setSearch(event.target.value);
  };
  const style = {...node.style};
  const isPassword = node.inputType === "password";
  if (node.kind === "select") {
    return <select className="fig-input fig-select" style={style} aria-label={node.label || "Option"} value={value} onChange={change}>
      {selectOptions(node).map(option => <option key={option}>{option}</option>)}
    </select>;
  }
  if (node.kind === "textarea") {
    return <textarea className="fig-input fig-textarea" style={style} value={value} onChange={change} aria-label={node.label || "Message"} />;
  }
  if (node.inputType === "checkbox") return <input type="checkbox" className="fig-check" style={style} checked={checked} aria-label={node.label} onChange={e => {setChecked(e.target.checked);ctx.setField(node.label,e.target.checked)}} />;
  return <input className="fig-input" style={style} type={isSearch ? "search" : isPassword && ctx.showPassword ? "text" : node.inputType}
    aria-label={node.label || "Input"} placeholder={isPlaceholder ? node.value : ""} value={value} onChange={change}
    autoComplete={isPassword ? "new-password" : "off"} onKeyDown={e => {if(e.key==="Enter" && ctx.isLogin)ctx.action({label:"Sign in"})}} />;
}

function TextNode({node}) {
  const style = node.style;
  return <span className="fig-node fig-text" style={style} data-layer={node.name}>
    {node.lines?.length ? node.lines.map((line,i) => <span key={i} className="fig-line" style={{left:line.x,top:line.y,height:line.h,lineHeight:px(line.h)}}>{line.text}</span>) :
      node.parts?.length ? node.parts.map((part,i) => <span key={i} style={{fontWeight:part.weight}}>{part.text}</span>) : node.text}
  </span>;
}
function Layer({node,root=false}) {
  const ctx = useContext(InteractionContext);
  let style = node.style;
  let cls = "fig-node";
  if(root) cls += " fig-root";
  if (node.style.display === "none") return null;
  if (node.kind === "text") return <TextNode node={node}/>;
  if (node.kind === "vector") return <svg className="fig-node fig-vector" aria-hidden="true" style={style} viewBox={`0 0 ${style.width || 1} ${style.height || 1}`} overflow="visible">
    {node.paths.map((p,i)=><path key={i} d={p.d} fill={p.color} fillRule={p.rule}/>)}</svg>;
  if (["input","textarea","select"].includes(node.kind)) return <NativeInput node={node}/>;
  if (node.rowText && ctx.search && !node.rowText.toLowerCase().includes(ctx.search.toLowerCase())) style={...style,visibility:"hidden"};
  const content=node.children?.map(child=><Layer node={child} key={child.id}/>);
  if (node.kind === "action") return <button type="button" className={cls+" fig-action"} style={style} aria-label={node.label} data-layer={node.name} title={node.label}
    onClick={e=>{e.stopPropagation();ctx.action(node)}}>{content}</button>;
  let Tag = {heading:"h"+(node.level||2),main:"main",section:"section",header:"header",footer:"footer",sidebar:"aside",nav:"nav"}[node.kind] || "div";
  if(node.kind==="sidebar") cls+=" fig-sidebar";
  if(node.name==="Gradient") cls+=" fig-gradient";
  if(node.kind==="form") cls+=" fig-form";
  if(node.name==="Section" && ctx.isLogin) cls+=" login-card";
  return <Tag className={cls} style={style} data-layer={node.name}>{content}</Tag>;
}

export function ModalSurface({children,onClose,label}) {
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow="hidden";
    const handler=e=>{if(e.key==="Escape")onClose()};
    window.addEventListener("keydown",handler);
    return ()=>{document.body.style.overflow=old;window.removeEventListener("keydown",handler)};
  },[onClose]);
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <div className="modal-contents" role="dialog" aria-modal="true" aria-label={label}>{children}</div>
  </div>;
}

export function DesignScreen({design,meta,onAction,embedded=false,showOverlay=false,onClose}) {
  const [width,setWidth] = useState(window.innerWidth);
  const [search,setSearch] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [fields,setFields] = useState({});
  const isLogin = meta.path.startsWith("/login/");
  useEffect(()=>{const resize=()=>setWidth(window.innerWidth);window.addEventListener("resize",resize);return()=>window.removeEventListener("resize",resize)},[]);
  const action=node=>{
    if(node.label==="Show password"){setShowPassword(v=>!v);return}
    onAction(node,fields);
  };
  const ctx={search,setSearch,showPassword,isLogin,action,setField:(key,val)=>setFields(old=>({...old,[key]:val}))};
  const isModal=embedded||meta.dialog;
  const minWidth=isLogin?0:920;
  const scale = isModal ? Math.min(1,(width-30)/meta.width) : Math.min(1.25,Math.max(width,minWidth)/meta.width);
  const mobileLogin=isLogin && width<680;
  const loginScale=Math.min(1,(width-24)/465);
  const actualScale=mobileLogin?loginScale:scale;
  const stageWidth=mobileLogin?width:meta.width*actualScale;
  return <InteractionContext.Provider value={ctx}>
    <div className={`screen-stage ${isModal?"screen-modal":""} ${mobileLogin?"mobile-login":""}`} style={{width:stageWidth,height:meta.height*actualScale,"--login-shift":mobileLogin?`${(width-meta.width*actualScale)/2}px`:"0px"}}>
      <div className="screen-scale" style={{width:meta.width,height:meta.height,zoom:actualScale,marginLeft:mobileLogin?`calc(var(--login-shift) / ${actualScale})`:0}}>
        <Layer node={design} root/>
      </div>
      {mobileLogin && <div className="mobile-login-brand"><img src="/images/e75771d43f356a1888fb8222378e36b0820b5de3.jpg" alt="" /><span><strong>hook</strong>blocker</span></div>}
    </div>
    {showOverlay && meta.overlay && <ModalSurface onClose={onClose} label={meta.overlay.name}>
      <div className="screen-stage screen-modal" style={{width:Math.min(meta.overlay.style.width,width-30),height:meta.overlay.style.height*Math.min(1,(width-30)/meta.overlay.style.width)}}>
        <div style={{position:"relative",width:meta.overlay.style.width,height:meta.overlay.style.height,zoom:Math.min(1,(width-30)/meta.overlay.style.width)}}><Layer node={meta.overlay} root/></div>
      </div>
    </ModalSurface>}
  </InteractionContext.Provider>
}
