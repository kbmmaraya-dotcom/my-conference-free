import { NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";
import { getSignedInUser } from "@/lib/auth";
export async function POST(req:Request) {
 const {supabase,user}=await getSignedInUser();
 if(!user)return NextResponse.json({error:"Sign in is required."},{status:401});
 const {room_code,email}=await req.json();
 if(typeof email!=="string"||!email.includes("@")||typeof room_code!=="string")return NextResponse.json({error:"Valid room code and email are required."},{status:400});
 const {data:meeting}=await supabase.from("meetings").select("id,created_by").eq("room_code",room_code).maybeSingle();
 if(!meeting||meeting.created_by!==user.id)return NextResponse.json({error:"Only the meeting creator can invite participants."},{status:403});
 const rawToken=randomBytes(32).toString("hex");
 const token_hash=createHash("sha256").update(rawToken).digest("hex");
 const expires_at=new Date(Date.now()+7*24*60*60*1000).toISOString();
 const {error}=await supabase.from("meeting_invites").insert({meeting_id:meeting.id,invited_email:email.toLowerCase(),token_hash,expires_at});
 if(error)return NextResponse.json({error:error.message},{status:400});
 const link=`${process.env.APP_BASE_URL||new URL(req.url).origin}/meeting/${encodeURIComponent(room_code)}?invite=${rawToken}`;
 return NextResponse.json({message:"Invitation created. Send this private link to the invited person.",invite_link:link});
}
