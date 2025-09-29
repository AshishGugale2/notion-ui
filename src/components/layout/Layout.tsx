import { useDispatch, useSelector } from "react-redux";
import MainContent from "../main/MainContent";
import IconSidebar from "../sidebar/IconSidebar";
import PreviewSidebar from "../sidebar/NotesSidebar";
import type { AppDispatch, RootState } from "@/store";
import { useEffect } from "react";
import { fetchNotes } from "@/redux/notesSlice";
import { NavItem } from "@/types/notesTypes";
import NewChatPage from "../main/NewNotePage";
import { SidebarInset } from "../ui/sidebar";
import Breadcrumbs from "../common/Breadcrumbs";

const Layout = () => {
  const dispatch = useDispatch<AppDispatch>();

  const selectedIcon: NavItem = useSelector(
    (state: RootState) => state.notes.selectedIcon
  );

  useEffect(() => {
    dispatch(fetchNotes(selectedIcon));
  }, [dispatch, selectedIcon]);

  return (
    <div className="flex h-screen overflow-hidden w-full  bg-[#2a2438]">
      <IconSidebar />
      {selectedIcon !== "CREATE" && <PreviewSidebar />}
      <div className="flex-1 bg-gradient-to-br from-[#f9f8fc] via-[#f4f2fa] to-[#edeafd] text-gray-900">
        <SidebarInset>
          <Breadcrumbs />
          {selectedIcon === "CREATE" ? (
            <div>
              <NewChatPage/>
            </div>
          ) : (
            <div>
              <MainContent />
            </div>
          )}
        </SidebarInset>
      </div>
    </div>
  );
};

export default Layout;
