import {redirect} from "next/navigation";import {role} from "@/lib/server";import Panel from "./panel";
export default async function Admin(){if(await role()!=="admin")redirect("/login");return <Panel/>}
