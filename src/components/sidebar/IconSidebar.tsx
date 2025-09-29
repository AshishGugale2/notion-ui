import { navConfig, navHeaderConfig } from "../utils/navConfig";
import { NavUser } from "@/components/sidebar/NavUser";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useDispatch, useSelector } from "react-redux";
import { NavItem } from "@/types/notesTypes";
import type { AppDispatch, RootState } from "@/store";
import { setSelectedIcon } from "@/redux/notesSlice";
import { motion, AnimatePresence } from "framer-motion";

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
};

const IconSidebar = () => {
  const { setOpen } = useSidebar();
  const dispatch = useDispatch<AppDispatch>();
  const selectedIcon: NavItem = useSelector(
    (state: RootState) => state.notes.selectedIcon
  );

  return (
    <Sidebar
      collapsible="none"
      className="w-[60px] border-r border-[#2d2a36] h-screen sticky top-0 flex flex-col bg-[#1f1d29] text-gray-300"
    >
      {/* Logo / Top Section */}
      <SidebarHeader className="bg-[#262331] border-b border-[#2d2a36]">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={{ children: navHeaderConfig.title, hidden: false }}
              isActive={false}
              className="px-2.5 md:px-2 flex justify-center items-center rounded-md transition-colors"
            >
              <navHeaderConfig.icon className="w-5 h-5" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation Icons */}
      <SidebarContent className="flex-1">
        <SidebarGroup>
          <SidebarGroupContent className="px-1.5 md:px-0">
            <SidebarMenu>
              {Object.entries(navConfig).map(([key, { title, icon: Icon }]) => {
                const navKey = key as NavItem;
                const isActive = selectedIcon === navKey;

                return (
                  <SidebarMenuItem key={navKey} className="relative">
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-active-indicator"
                          className="absolute inset-0 rounded-md bg-[#343041] z-0"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                    </AnimatePresence>
                    <SidebarMenuButton
                      tooltip={{ children: title, hidden: false }}
                      onClick={() => {
                        dispatch(setSelectedIcon(navKey));
                        setOpen(true);
                      }}
                      isActive={isActive}
                      className={`relative z-10 px-2.5 md:px-2 flex justify-center items-center rounded-md transition-colors text-gray-400 hover:text-gray-200`}
                    >
                      <Icon className={`w-5 h-5 ${isActive ?  "text-violet-400 drop-shadow-lg" : "text-gray-400"}`} />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* User Profile Footer */}
      <SidebarFooter className="bg-[#262331] border-t border-[#2d2a36] flex justify-center items-center">
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
};

export default IconSidebar;