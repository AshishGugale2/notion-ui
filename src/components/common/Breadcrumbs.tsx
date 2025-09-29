import { useSelector } from "react-redux";
import { SidebarTrigger } from "../ui/sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import type { RootState } from "@/store";

const Breadcrumbs = () => {
  const retrievedActiveNote = useSelector(
    (state: RootState) => state.notes.selectedNote
  );
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-violet-200 bg-white/70 backdrop-blur-sm px-4">
      <SidebarTrigger className="-ml-1 text-gray-700 hover:text-gray-900" />
      <Separator orientation="vertical" className="mx-2 h-5 bg-violet-200" />
      {retrievedActiveNote ? (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem className="hidden md:block">
              <BreadcrumbLink
                href="#"
                className="text-gray-600 hover:text-gray-900"
              >
                Notes
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="hidden md:block text-gray-400" />
            <BreadcrumbItem>
              <BreadcrumbPage className="text-gray-900 font-semibold">
                {retrievedActiveNote.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ) : (
        <div className="text-gray-500 font-medium">Select something?</div>
      )}
    </header>
  );
};

export default Breadcrumbs;
