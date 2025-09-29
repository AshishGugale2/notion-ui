import { Inbox, ArchiveX, Trash2, PlusCircleIcon, Command } from "lucide-react";
import { NavItem } from "@/types/notesTypes";

export interface IconMetadata {
  title: string;
  url: string;
  icon: React.ElementType;
}

export const navConfig: Record<NavItem, IconMetadata> = {
  [NavItem.AllNotes]: {
    title: "All notes",
    url: "/notes/all",
    icon: Inbox,
  },
  [NavItem.Trash]: {
    title: "Trash",
    url: "/notes/trash",
    icon: Trash2,
  },
  [NavItem.Create]: {
    title: "Create",
    url: "/notes/create",
    icon: PlusCircleIcon,
  },
};

export const navHeaderConfig = {
  title: "Notion",
  url: "#",
  icon: Command,
};
