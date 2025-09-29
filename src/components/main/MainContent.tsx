import { Calendar, User, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "@/store";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { updateNote } from "@/redux/notesSlice"; // ⬅️ assume you have this action

const MainContent = () => {
  const dispatch = useDispatch<AppDispatch>();
  const retrievedActiveNote = useSelector(
    (state: RootState) => state.notes.selectedNote
  );

  const [isEditing, setIsEditing] = useState(false);
  const [draftContent, setDraftContent] = useState("");

  const handleStartEditing = () => {
    if (!retrievedActiveNote) return;
    setDraftContent(retrievedActiveNote.content);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!retrievedActiveNote) return;
    dispatch(
      updateNote({
        ...retrievedActiveNote,
        content: draftContent,
        lastUpdatedOn: new Date().toISOString(),
      })
    );
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraftContent(retrievedActiveNote?.content || "");
    setIsEditing(false);
  };

  return (
    <main className="container mx-auto px-6 py-10 flex justify-center h-screen">
      <AnimatePresence mode="wait">
        {retrievedActiveNote ? (
          <motion.article
            key={retrievedActiveNote.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto flex flex-col flex-1"
          >
            {/* Article Header */}
            <header className="mb-6 shrink-0">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                {retrievedActiveNote.title}
              </h1>
              {retrievedActiveNote.description && (
                <p className="text-lg text-gray-600 mb-6">
                  {retrievedActiveNote.description}
                </p>
              )}

              {/* Meta Info */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-6">
                {retrievedActiveNote.author && (
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{retrievedActiveNote.author}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {new Date(retrievedActiveNote.createdAt).toLocaleDateString(
                      "en-US",
                      { year: "numeric", month: "long", day: "numeric" }
                    )}
                  </span>
                </div>
              </div>

              {/* Tags */}
              {retrievedActiveNote.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {retrievedActiveNote.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="bg-violet-100 text-violet-700 hover:bg-violet-200 transition-colors"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
              <hr className="border-violet-200" />
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto pr-2 mb-20">
              {isEditing ? (
                <div className="flex flex-col gap-4">
                  <textarea
                    value={draftContent}
                    onChange={(e) => setDraftContent(e.target.value)}
                    className="w-full min-h-[200px] rounded-md border border-violet-200 p-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-violet-400"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-violet-600 text-white rounded hover:bg-violet-500"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="prose prose-lg max-w-none text-gray-800 whitespace-pre-line cursor-text"
                  onClick={handleStartEditing}
                  title="Click to edit"
                >
                  {retrievedActiveNote.content}
                </div>
              )}
            </div>
          </motion.article>
        ) : (
          <motion.div
            key="no-note"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center py-20 text-center text-gray-500"
          >
            <FileText className="w-12 h-12 text-violet-400 mb-4" />
            <h2 className="text-xl font-semibold text-gray-700">
              No note selected
            </h2>
            <p className="text-gray-500 mt-2">
              Please select a note from the sidebar to view its details.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default MainContent;
