import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "../components/DashboardSidebar";
import { Toaster } from "@/components/ui/toast";
import { panel } from "@/lib/styles";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      {/* Inset main panel: dark rounded card floating on the page canvas,
          matching the Figma dashboard frames. */}
      <main className="flex w-full flex-1 flex-col p-2">
        <div
          className={`flex min-h-[calc(100svh-1rem)] flex-1 flex-col overflow-hidden ${panel} bg-[#0a0a0b]`}
        >
          {children}
        </div>
      </main>
      <Toaster />
    </SidebarProvider>
  );
};

export default DashboardLayout;
