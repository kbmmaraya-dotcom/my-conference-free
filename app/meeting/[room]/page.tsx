import MeetingClient from "./meeting-client";
export default async function MeetingPage({params,searchParams}:{params:Promise<{room:string}>,searchParams:Promise<{invite?:string}>}) {
 const {room}=await params; const {invite}=await searchParams;
 return <MeetingClient room={decodeURIComponent(room)} inviteToken={invite||""}/>;
}
