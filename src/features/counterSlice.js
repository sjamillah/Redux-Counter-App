// Async decrement thunk
export const decrementAsync = createAsyncThunk(
  'counter/decrementAsync',
  async (amount) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(amount), 1000);
    });
  }
);
// src/features/counterSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Fake async API simulation
export const incrementAsync = createAsyncThunk(
  'counter/incrementAsync',
  async (amount) => {
    return new Promise((resolve) => {
      setTimeout(() => resolve(amount), 1000);
    });
  }
);



// Helper functions for localStorage
const STORAGE_KEY = 'counterAppState';
function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore write errors (e.g., localStorage full or unavailable)
  }
}
function loadState() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) return JSON.parse(s);
  } catch {
    // Ignore write errors (e.g., localStorage full or unavailable)
  }
  return null;
}

const defaultState = {
  value: 0,
  theme: 'light',
  history: [],
  status: 'idle',
  past: [],
  future: [],
  milestone: null
};
const loaded = loadState();
const initialState = loaded ? { ...defaultState, ...loaded } : defaultState;

const milestones = [50, 100, 200];

function checkMilestone(value) {
  return milestones.includes(value) ? value : null;
}

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.past.push({ value: state.value, history: [...state.history] });
      state.future = [];
      state.value += 1;
      state.history.push(`Incremented + to ${state.value}`);
      state.milestone = checkMilestone(state.value);
      saveState(state);
    },
    decrement: (state) => {
      state.past.push({ value: state.value, history: [...state.history] });
      state.future = [];
      state.value -= 1;
      state.history.push(`Decremented - to ${state.value}`);
      state.milestone = checkMilestone(state.value);
      saveState(state);
    },
    incrementByAmount: (state, action) => {
      state.past.push({ value: state.value, history: [...state.history] });
      state.future = [];
      state.value += action.payload;
      state.history.push(`Added ${action.payload} + total: ${state.value}`);
      state.milestone = checkMilestone(state.value);
      saveState(state);
    },
    decrementByAmount: (state, action) => {
      state.past.push({ value: state.value, history: [...state.history] });
      state.future = [];
      state.value -= action.payload;
      state.history.push(`Subtracted ${action.payload} - total: ${state.value}`);
      state.milestone = checkMilestone(state.value);
      saveState(state);
    },
    reset: (state) => {
      state.past.push({ value: state.value, history: [...state.history] });
      state.future = [];
      state.value = 0;
      state.history.push("Counter reset ");
      state.milestone = checkMilestone(state.value);
      saveState(state);
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState(state);
    },
    undo: (state) => {
      if (state.past.length > 0) {
        const prev = state.past.pop();
        state.future.unshift({ value: state.value, history: [...state.history] });
        state.value = prev.value;
        state.history = prev.history;
        state.milestone = checkMilestone(state.value);
        saveState(state);
      }
    },
    redo: (state) => {
      if (state.future.length > 0) {
        const next = state.future.shift();
        state.past.push({ value: state.value, history: [...state.history] });
        state.value = next.value;
        state.history = next.history;
        state.milestone = checkMilestone(state.value);
        saveState(state);
      }
    },
    clearMilestone: (state) => {
      state.milestone = null;
      saveState(state);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, (state) => {
        state.status = 'loading';
        saveState(state);
      })
      .addCase(incrementAsync.fulfilled, (state, action) => {
        state.past.push({ value: state.value, history: [...state.history] });
        state.future = [];
        state.value += action.payload;
        state.status = 'idle';
        state.history.push(`Async Added ${action.payload} ⏳ total: ${state.value}`);
        state.milestone = checkMilestone(state.value);
        saveState(state);
      })
      .addCase(decrementAsync.pending, (state) => {
        state.status = 'loading';
        saveState(state);
      })
      .addCase(decrementAsync.fulfilled, (state, action) => {
        state.past.push({ value: state.value, history: [...state.history] });
        state.future = [];
        state.value -= action.payload;
        state.status = 'idle';
        state.history.push(`Async Subtracted ${action.payload} ⏳ total: ${state.value}`);
        state.milestone = checkMilestone(state.value);
        saveState(state);
      });
  }
});

export const { increment, decrement, incrementByAmount, decrementByAmount, reset, toggleTheme, undo, redo, clearMilestone } = counterSlice.actions;
export default counterSlice.reducer;
