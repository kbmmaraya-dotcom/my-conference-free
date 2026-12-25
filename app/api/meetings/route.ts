import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { getSignedInUser } from "@/lib/auth";
export async function POST(req:Request) {
 const {supabase,user}=await getSignedInUser();
 if(!user)return NextResponse.json({error:"Sign in is required."},{status:401});
 const body=await req.json().catch(()=>({}));
 const room_code="mc-"+randomBytes(8).toString("hex");
 const {data,error}=await supabase.from("meetings").insert({room_code,title:String(body.title||"Meeting").slice(0,100),created_by:user.id}).select("id,room_code,title").single();
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json(data);
}
