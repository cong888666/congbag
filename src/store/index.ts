import { create } from 'zustand';
import { supabase } from '../utils/supabase';
import { User, Course, Lesson, Exercise, Achievement, Badge } from '../types';

interface AppState {
  // User state
  user: User | null;
  loading: boolean;
  error: string | null;
  
  // Course state
  courses: Course[];
  currentCourse: Course | null;
  lessons: Lesson[];
  currentLesson: Lesson | null;
  exercises: Exercise[];
  
  // Achievement state
  achievements: Achievement[];
  badges: Badge[];
  
  // Actions
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  loadUser: () => Promise<void>;
  loadCourses: () => Promise<void>;
  loadCourse: (courseId: string) => Promise<void>;
  loadLessons: (courseId: string) => Promise<void>;
  loadExercises: (lessonId: string) => Promise<void>;
  loadAchievements: () => Promise<void>;
  loadBadges: () => Promise<void>;
  enrollCourse: (courseId: string) => Promise<void>;
  updateProgress: (courseId: string, lessonId: string, completed: boolean) => Promise<void>;
  submitExercise: (exerciseId: string, code: string) => Promise<boolean>;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial state
  user: null,
  loading: false,
  error: null,
  courses: [],
  currentCourse: null,
  lessons: [],
  currentLesson: null,
  exercises: [],
  achievements: [],
  badges: [],
  
  // Authentication actions
  signUp: async (email, password, name) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } }
      });
      
      if (error) throw error;
      
      if (data.user) {
        set({ user: {
          id: data.user.id,
          email: data.user.email || '',
          name: data.user.user_metadata?.name || '',
          role: 'free',
          created_at: data.user.created_at
        }});
      }
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  signIn: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      if (error) throw error;
      
      if (data.user) {
        set({ user: {
          id: data.user.id,
          email: data.user.email || '',
          name: data.user.user_metadata?.name || '',
          role: 'free',
          created_at: data.user.created_at
        }});
      }
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  signOut: async () => {
    set({ loading: true });
    try {
      await supabase.auth.signOut();
      set({ user: null });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  loadUser: async () => {
    set({ loading: true });
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        set({ user: {
          id: user.id,
          email: user.email || '',
          name: user.user_metadata?.name || '',
          role: 'free',
          created_at: user.created_at
        }});
      }
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  // Course actions
  loadCourses: async () => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*');
      
      if (error) throw error;
      set({ courses: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  loadCourse: async (courseId) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single();
      
      if (error) throw error;
      set({ currentCourse: data });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  loadLessons: async (courseId) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('order', { ascending: true });
      
      if (error) throw error;
      set({ lessons: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  loadExercises: async (lessonId) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('exercises')
        .select('*')
        .eq('lesson_id', lessonId);
      
      if (error) throw error;
      set({ exercises: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  // Achievement actions
  loadAchievements: async () => {
    const user = get().user;
    if (!user) return;
    
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('achievements')
        .select('*, badges(*)')
        .eq('user_id', user.id);
      
      if (error) throw error;
      set({ achievements: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  loadBadges: async () => {
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('badges')
        .select('*');
      
      if (error) throw error;
      set({ badges: data || [] });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  enrollCourse: async (courseId) => {
    const user = get().user;
    if (!user) return;
    
    set({ loading: true });
    try {
      const { data, error } = await supabase
        .from('enrollments')
        .insert({
          user_id: user.id,
          course_id: courseId,
          progress: {},
          completed: false
        });
      
      if (error) throw error;
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  updateProgress: async (courseId, lessonId, completed) => {
    const user = get().user;
    if (!user) return;
    
    set({ loading: true });
    try {
      // First, get the current enrollment
      const { data: enrollment, error: getError } = await supabase
        .from('enrollments')
        .select('*')
        .eq('user_id', user.id)
        .eq('course_id', courseId)
        .single();
      
      if (getError) throw getError;
      
      // Update progress
      const updatedProgress = {
        ...enrollment.progress,
        [lessonId]: completed
      };
      
      // Check if all lessons are completed
      const { data: lessons } = await supabase
        .from('lessons')
        .select('id')
        .eq('course_id', courseId);
      
      const allCompleted = lessons?.every(lesson => updatedProgress[lesson.id]) || false;
      
      // Update enrollment
      const { error: updateError } = await supabase
        .from('enrollments')
        .update({
          progress: updatedProgress,
          completed: allCompleted
        })
        .eq('id', enrollment.id);
      
      if (updateError) throw updateError;
      
      // If course is completed, award badge
      if (allCompleted) {
        // Logic to award badge would go here
      }
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ loading: false });
    }
  },
  
  submitExercise: async (exerciseId, code) => {
    const user = get().user;
    if (!user) return false;
    
    set({ loading: true });
    try {
      // In a real app, this would call an external API to execute code
      // For demo purposes, we'll simulate a successful submission
      const passed = true;
      
      const { data, error } = await supabase
        .from('submissions')
        .insert({
          user_id: user.id,
          exercise_id: exerciseId,
          code,
          result: { output: 'Success!' },
          passed
        });
      
      if (error) throw error;
      return passed;
    } catch (error) {
      set({ error: (error as Error).message });
      return false;
    } finally {
      set({ loading: false });
    }
  }
}));
