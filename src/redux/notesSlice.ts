import { NavItem, type NotesItem, type NotesState } from "@/types/notesTypes";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState: NotesState = {
  notes: [],
  selectedNote: null,
  selectedIcon: NavItem.AllNotes,
  isLoading: false,
  isError: false,
};

export const fetchNotes = createAsyncThunk(
  "notes/fetchNotes",
  async (icon: NavItem, { dispatch, rejectWithValue }) => {
    try {
      dispatch(notesSlice.actions.setSelectedIcon(icon));

      if (icon === NavItem.AllNotes) {
        const response = await axios.get("http://localhost:8080/notes/listAll");
        return response.data.data;
      } else if (icon === NavItem.Trash) {
        const response = await axios.get("http://localhost:8080/notes/listAllTrash");
        return response.data.data;
      }
      return [];
    } catch (error) {
      console.error(error);
      return rejectWithValue(error);
    }
  }
);

export const createNote = createAsyncThunk(
  "notes/createNote",
  async (note: NotesItem, { rejectWithValue }) => {
    try {
      await axios.post("http://localhost:8080/notes/create", note);
    } catch (error) {
      console.error(error);
      return rejectWithValue(error);
    }
  }
);

export const updateNote = createAsyncThunk(
  "notes/updateNote",
  async (note: NotesItem, { rejectWithValue }) => {
    try {
      const response = await axios.patch(`http://localhost:8080/notes/edit/${note.id}`, note);
      return response.data.data;
    } catch (error) {
      console.error(error);
      return rejectWithValue(error.response?.data || error.message || "Unknown error");
    }
  }
);

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    setSelectedNote: (state, action) => {
      state.selectedNote = action.payload;
    },
    setSelectedIcon: (state, action) => {
      state.selectedIcon = action.payload;
      state.selectedNote = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchNotes.fulfilled, (state, { payload }) => {
        state.notes = payload;
        state.isLoading = false;
      })
      .addCase(fetchNotes.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.notes = [];
      })
      .addCase(createNote.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(createNote.fulfilled, (state) => {
        state.isLoading = false;
        state.selectedIcon = NavItem.AllNotes;
      })
      .addCase(createNote.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.selectedIcon = NavItem.AllNotes;
      })
      .addCase(updateNote.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(updateNote.fulfilled, (state, { payload }) => {
        state.isLoading = false;
        state.selectedNote = payload;
      
        // 🔑 Replace the updated note inside the array
        const idx = state.notes.findIndex((n) => n.id === payload.id);
        if (idx !== -1) {
          state.notes[idx] = payload;
        }
      })
      .addCase(updateNote.rejected, (state) => {
        state.isLoading = false;
        state.isError = true;
        state.selectedIcon = NavItem.AllNotes;
      });
  },
});

export const { setSelectedNote, setSelectedIcon } = notesSlice.actions;
export default notesSlice.reducer;
