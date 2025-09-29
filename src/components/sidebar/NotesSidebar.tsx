import { Tag } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInput,
} from "@/components/ui/sidebar";
import { Switch } from "@/components/ui/switch";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store";
import type { NotesItem } from "@/types/notesTypes";
import { setSelectedNote } from "@/redux/notesSlice";
import { motion, AnimatePresence } from "framer-motion";

// Map of colors
const colorMap: Record<string, string> = {
  blue: "#60a5fa",
  yellow: "#fcd34d",
  green: "#34d399",
  purple: "#c084fc",
  violet: "violet",
};

// Convert epoch -> relative time
const formatRelativeTime = (dateString: string) => {
  const date = new Date(dateString);
  const diffMs = Date.now() - date.getTime();

  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(days / 7);

  if (seconds < 60) return `${seconds}s ago`;
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return `${weeks}w ago`;
};


const NotesSidebar = () => {
  const dispatch = useDispatch<AppDispatch>();

  const retrievedNotes: NotesItem[] = useSelector(
    (state: RootState) => state.notes.notes
  );

  const selectedNote = useSelector(
    (state: RootState) => state.notes.selectedNote
  );

  return (
    <Sidebar
      collapsible="none"
      className="w-[300px] border-r border-violet-200 flex flex-col bg-gradient-to-b from-[#f9f8fc] via-[#f4f2fa] to-[#edeafd] text-gray-800"
    >
      {/* Sidebar Header */}
      <SidebarHeader className="gap-3.5 border-b border-violet-200 p-4 flex-shrink-0 bg-white/70 backdrop-blur-sm">
        <div className="flex w-full items-center justify-between">
          <div className="text-base font-semibold text-gray-900">Notion</div>
          <Label className="flex items-center gap-2 text-sm text-gray-600">
            <span>Pinned</span>
            <Switch className="shadow-none" />
          </Label>
        </div>
        <SidebarInput
          placeholder={`${retrievedNotes.length === 0 ? "No notes found ": "Search for something..."} `}
          className="bg-white/70 border border-violet-200 rounded-md text-gray-800 placeholder:text-gray-400"
        />
      </SidebarHeader>

      {/* Notes List */}
      <SidebarContent className="overflow-y-auto flex-1">
        <SidebarGroup className="px-0">
          <SidebarGroupContent>
            <AnimatePresence initial={false}>
              {retrievedNotes &&
                retrievedNotes.map((note) => {
                  const isSelected = selectedNote?.id === note.id;
                  return (
                    <motion.a
                      key={note.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      href="#"
                      onClick={() => dispatch(setSelectedNote(note))}
                      className={`flex flex-col gap-2 border-b border-violet-200 p-4 text-sm leading-tight last:border-b-0 transition-colors
            ${
              isSelected
                ? "bg-violet-200 text-gray-900"
                : "hover:bg-violet-100 hover:text-gray-900"
            }`}
                      style={{
                        borderLeft: `4px solid ${
                          isSelected
                            ? "#7c3aed" // darker accent for selected note
                            : colorMap[note.color] || "#6b7280"
                        }`,
                      }}
                    >
                      <div className="flex w-full items-center gap-2">
                        <span className="font-medium">{note.title}</span>
                        <span className="ml-auto text-xs text-gray-500">
                          {formatRelativeTime(note.createdAt)}
                        </span>
                      </div>

                      <span className="line-clamp-2 w-full text-xs whitespace-break-spaces text-gray-600">
                        {note.description}
                      </span>

                      {/* Tags + Author */}
                      <div className="flex items-center text-[10px] text-gray-500">
                        <div className="flex gap-2 overflow-x-auto tags-scrollbar pr-2 flex-shrink-0 w-[180px]">
                          {note.tags.map((tag) => (
                            <span
                              key={tag}
                              className="flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-violet-700 whitespace-nowrap"
                            >
                              <Tag className="h-3 w-3" /> {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex-1" />
                        <span className={`font-semibold capitalize`}>
                          {note.author}
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
            </AnimatePresence>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default NotesSidebar;
