import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { createClient } from "@supabase/supabase-js";
import { getSignedInUser } from "@/lib/auth";

export async function POST(req:Request) {
 const {user}=await getSignedInUser();
 if(!user)return NextResponse.json({error:"Sign in before joining."},{status:401});
 const {room_code,invite_token}=await req.json();
 if(typeof room_code!=="string"||typeof invite_token!=="string")return NextResponse.json({error:"A valid invitation link is required."},{status:400});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
 const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!serviceKey)return NextResponse.json({error:"Server database configuration is incomplete."},{status:503});
 const admin=createClient(url,serviceKey,{auth:{autoRefreshToken:false,persistSession:false}});
 const {data:meeting}=await admin.from("meetings").select("id,room_code,created_by").eq("room_code",room_code).maybeSingle();
 if(!meeting)return NextResponse.json({error:"Meeting not found."},{status:404});
 const isHost=meeting.created_by===user.id;
 if(!isHost) {
  const tokenHash=createHash("sha256").update(invite_token).digest("hex");
  const {data:invite}=await admin.from("meeting_invites").select("id,invited_email,expires_at").eq("meeting_id",meeting.id).eq("token_hash",tokenHash).maybeSingle();
  if(!invite||new Date(invite.expires_at)<new Date()||invite.invited_email.toLowerCase()!==user.email?.toLowerCase()) {
   return NextResponse.json({error:"This invitation is invalid, expired, or belongs to another email."},{status:403});
  }
 }
 const domain=(process.env.JITSI_DOMAIN||process.env.NEXT_PUBLIC_JITSI_DOMAIN||"meet.jit.si").replace(/^https?:\/\//,"").replace(/\/$/,"");
 return NextResponse.json({domain,room:room_code,isHost,displayName:user.email||"Meeting participant"});
}
