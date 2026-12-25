"use client";
import { useState } from "react";
export default function Home() {
 const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [message,setMessage]=useState("");
 const [room,setRoom]=useState(""); const [inviteEmail,setInviteEmail]=useState(""); const [meetingUrl,setMeetingUrl]=useState(""); const [inviteUrl,setInviteUrl]=useState("");
 async function auth(action:"signup"|"login") {
  const r=await fetch("/api/auth/"+action,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,password})});
  const j=await r.json(); setMessage(j.error||j.message||"Request completed."); if(r.ok) location.reload();
 }
 async function createMeeting() {
  const r=await fetch("/api/meetings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:"New meeting"})});
  const j=await r.json(); if(!r.ok){setMessage(j.error||"Could not create meeting");return;} setRoom(j.room_code); setMeetingUrl(location.origin+"/meeting/"+encodeURIComponent(j.room_code)); setInviteUrl(""); setMessage("Meeting created. You can join now or create an invitation.");
 }
 async function invite() {
  const r=await fetch("/api/invites",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({room_code:room,email:inviteEmail})});
  const j=await r.json(); setMessage(j.error||("Invitation created for "+inviteEmail)); if(r.ok){setInviteEmail("");setInviteUrl(j.invite_link||"");}
 }
 return <main className="wrap">
  <header><div className="logo">M</div><div><b>MY CONFERENCE</b><small>PRIVATE VIDEO MEETINGS</small></div><a href="/admin">Admin</a></header>
  <section className="hero"><span className="tag">BROWSER-BASED • PHONE + COMPUTER</span><h1>Meet securely.<br/><em>Work together.</em></h1><p>Sign in to create a meeting or join a meeting you have been invited to.</p></section>
  <section className="panel"><h2>Account</h2><input placeholder="Email address" type="email" value={email} onChange={e=>setEmail(e.target.value)}/><input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)}/><div className="buttons"><button onClick={()=>auth("signup")}>Create account</button><button className="secondary" onClick={()=>auth("login")}>Sign in</button></div></section>
  <section className="panel"><h2>Meeting management</h2><p>Only signed-in users can create meetings. My Conference checks invitation access before opening Jitsi.</p><button onClick={createMeeting}>Create meeting</button>{room&&<><p>Room code: <b>{room}</b></p><p><a href={meetingUrl}>Join your meeting</a></p><input placeholder="Invitee email" type="email" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)}/><button className="secondary" onClick={invite} disabled={!inviteEmail}>Create invitation link</button>{inviteUrl&&<p><b>Invitation link (copy and send privately):</b><br/><a href={inviteUrl}>{inviteUrl}</a><br/><button className="secondary" onClick={()=>navigator.clipboard?.writeText(inviteUrl)}>Copy invitation link</button></p>}</>}</section>
  {message&&<p className="notice">{message}</p>}<footer>Free public Jitsi mode • Public Jitsi rooms are not server-enforced private rooms.</footer>
 </main>;
}
