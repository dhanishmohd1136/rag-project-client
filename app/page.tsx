import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

async function Homepage(){

  const { userId } = await auth();

  if (userId){
    redirect("/projects")
  }else{
    redirect("/sign-in")
  }
}

export default Homepage;