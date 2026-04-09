export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: string;
  thumbnail: string;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  content: string;
  order: number;
  created_at: string;
}

export interface Exercise {
  id: string;
  lesson_id: string;
  title: string;
  description: string;
  difficulty: string;
  test_cases: any;
  created_at: string;
}

export interface Submission {
  id: string;
  user_id: string;
  exercise_id: string;
  code: string;
  result: any;
  passed: boolean;
  created_at: string;
}

export interface Enrollment {
  id: string;
  user_id: string;
  course_id: string;
  progress: any;
  completed: boolean;
  created_at: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: any;
  created_at: string;
}

export interface Achievement {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  badge?: Badge;
}
