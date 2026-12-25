import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
export async function POST(req:Request) {
 const {email,password}=await req.json();
 const supabase=await createSupabaseServerClient();
 const {error}=await supabase.auth.signInWithPassword({email,password});
 if(error)return NextResponse.json({error:error.message},{status:401});
 return NextResponse.json({message:"Signed in."});
}
