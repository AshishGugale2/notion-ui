import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";
import { Tag, X } from "lucide-react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store";
import { createNote } from "@/redux/notesSlice";
import type { NotesItem } from "@/types/notesTypes";

const colorOptions = [
  { name: "blue", hex: "#60a5fa" },
  { name: "yellow", hex: "#fcd34d" },
  { name: "green", hex: "#34d399" },
  { name: "purple", hex: "#c084fc" },
  { name: "violet", hex: "#8b5cf6" },
  { name: "gray", hex: "#6b7280" },
];

const NewChatPage = ({ onCancel }: { onCancel: () => void }) => {
  const availableTags = ["Diary entry"];
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [selectedColor, setSelectedColor] = useState<string>("violet");

  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = () => {
    if (!title.trim()) return;
    const newNote: NotesItem = {
      id: crypto.randomUUID(),
      title,
      description,
      content,
      tags,
      color: selectedColor,
      author: "Ashish",
      createdAt: new Date().toISOString(),
      lastUpdatedOn: new Date().toISOString(),
      status: "ACTIVE",
    };
    dispatch(createNote(newNote));
  };

  const handleAddTag = () => {
    const newTag = tagInput.trim();
    if (newTag && !tags.includes(newTag)) {
      setTags([...tags, newTag]);
    }
    setTagInput("");
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <main className="h-screen flex flex-col max-w-4xl mx-auto w-full px-6">
      {/* Header */}
      <div className="py-6">
        <h1 className="text-3xl font-bold text-gray-900">Create a New Note</h1>
      </div>

      {/* Scrollable content */}
      <motion.div
        key="new-note"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.3 }}
        className="flex-1 overflow-y-auto pr-2 space-y-6"
      >
        {/* Color picker + form */}
        <div className="flex gap-8">
          {/* Color picker column */}
          <div className="w-16 flex flex-col items-center pt-2 mr-8">
            <p className="text-xs font-medium text-gray-500 mb-2">Color</p>
            {colorOptions.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color.name)}
                className={`w-8 h-8 rounded-full border-2 transition mb-2 
                  ${
                    selectedColor === color.name
                      ? "border-gray-900 scale-110"
                      : "border-transparent"
                  }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>

          {/* Form column */}
          <div className="flex-1">
            {/* Title */}
            <div className="mb-4">
              <label className="block text-sm mb-1 text-gray-700">Title</label>
              <Input
                placeholder="Enter note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-white border-violet-200 text-gray-900"
              />
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-sm mb-1 text-gray-700">
                Description
              </label>
              <Input
                placeholder="Enter note description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="bg-white border-violet-200 text-gray-900"
              />
            </div>

            {/* Body */}
            <div className="mb-6">
              <label className="block text-sm mb-1 text-gray-700">Content</label>
              <Textarea
                placeholder="Type the note content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="min-h-[150px] bg-white border-violet-200 text-gray-900"
              />
            </div>

            {/* Tags */}
            <div className="mb-6">
              <label className="block text-sm mb-1 text-gray-700 flex items-center gap-2">
                <Tag className="h-4 w-4 text-violet-600" /> Tags
              </label>

              {/* Tag input */}
              <div className="flex gap-2 mb-3">
                <Input
                  placeholder="Add a tag..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                  className="bg-white border-violet-200 text-gray-900"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddTag}
                  className="border-violet-200 text-violet-700 hover:bg-violet-100"
                >
                  Add
                </Button>
              </div>

              {/* Selected tags */}
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-violet-700"
                  >
                    <Tag className="h-3 w-3" /> {tag}
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="text-gray-500 hover:text-red-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Suggested tags */}
              {availableTags.length > 0 && (
                <div className="mt-4 mb-24">
                  <p className="text-xs text-gray-500 ">Suggested tags:</p>
                  <div className="flex flex-wrap gap-2">
                    {availableTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() =>
                          !tags.includes(tag) && setTags([...tags, tag])
                        }
                        className="rounded-full border border-violet-200 px-2 py-0.5 text-sm text-gray-700 hover:bg-violet-100"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sticky footer */}
      <div className="sticky bottom-0 bg-white border-t border-violet-200 py-4 flex gap-3">
        <Button
          onClick={handleSubmit}
          className="bg-violet-600 hover:bg-violet-500 text-white"
        >
          Save note
        </Button>
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-violet-200 text-gray-700 hover:bg-violet-100"
        >
          Cancel
        </Button>
      </div>
    </main>
  );
};

export default NewChatPage;