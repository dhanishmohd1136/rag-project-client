import { Sidebar } from "@/components/layout/Sidebar";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";



export default async function DashboardLayout({
    children,
}:{
    children :React.ReactNode;
}){
    const  { userId } = await auth();

    if (!userId){
        redirect("/sign-in");
    }




    return (
        <div className="flex h-screen bg-[#0f0f0f] text-white overflow-hidden" >
            <Sidebar/>
            <main className='flex-1 flex flex-col overflow-y-auto'>{children}</main>

        </div>
    );
}
