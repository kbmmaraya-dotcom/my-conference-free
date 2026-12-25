import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export async function POST(req:Request) {
 const {email,password}=await req.json();
 if(!email||!password||password.length<10) return NextResponse.json({error:"Enter an email and a password with at least 10 characters."},{status:400});
 const supabase=await createSupabaseServerClient();
 const {error}=await supabase.auth.signUp({email,password});
 if(error)return NextResponse.json({error:error.message},{status:400});
 return NextResponse.json({message:"Account request created. Check your email to confirm it."});
}
