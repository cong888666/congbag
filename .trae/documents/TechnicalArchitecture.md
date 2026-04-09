## 1. Architecture Design
```mermaid
flowchart TD
    A[Frontend: React + Tailwind CSS] --> B[Supabase Auth]
    A --> C[Supabase Database]
    A --> D[Supabase Storage]
    A --> E[External Services]
    E --> F[Code Execution API]
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (Auth, Database, Storage)
- Database: Supabase (PostgreSQL)
- External Services: Code execution API for interactive coding exercises

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with hero section, course categories, and featured courses |
| /courses | Course catalog with filters and search functionality |
| /courses/:id | Course detail page with lessons and interactive content |
| /practice | Practice and assessment page with coding challenges |
| /achievements | Achievement system page with badges and leaderboard |
| /profile | User profile page with learning history and settings |
| /login | User login page |
| /register | User registration page |

## 4. API Definitions
### Supabase Auth API
- `signUp(email, password)`: Register a new user
- `signIn(email, password)`: Login an existing user
- `signOut()`: Logout the current user
- `getUser()`: Get current user information

### Supabase Database API
- `courses`: Get all courses with filters
- `course(id)`: Get course details by ID
- `lessons(courseId)`: Get lessons for a course
- `exercises(lessonId)`: Get exercises for a lesson
- `submissions(userId, exerciseId)`: Get user submissions for an exercise
- `achievements(userId)`: Get user achievements
- `badges(userId)`: Get user badges

### Code Execution API
- `executeCode(code, language)`: Execute code and return results

## 5. Server Architecture Diagram
```mermaid
flowchart TD
    A[Frontend Components] --> B[Supabase Client SDK]
    B --> C[Supabase Auth]
    B --> D[Supabase Database]
    B --> E[Supabase Storage]
    A --> F[Code Execution API]
```

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    USERS ||--o{ ENROLLMENTS : has
    USERS ||--o{ SUBMISSIONS : submits
    USERS ||--o{ ACHIEVEMENTS : earns
    COURSES ||--o{ LESSONS : contains
    COURSES ||--o{ ENROLLMENTS : has
    LESSONS ||--o{ EXERCISES : contains
    EXERCISES ||--o{ SUBMISSIONS : has
    BADGES ||--o{ ACHIEVEMENTS : awarded
    
    USERS {
        id UUID
        email STRING
        name STRING
        role STRING
        created_at TIMESTAMP
    }
    
    COURSES {
        id UUID
        title STRING
        description TEXT
        category STRING
        level STRING
        thumbnail STRING
        created_at TIMESTAMP
    }
    
    LESSONS {
        id UUID
        course_id UUID
        title STRING
        content TEXT
        order INT
        created_at TIMESTAMP
    }
    
    EXERCISES {
        id UUID
        lesson_id UUID
        title STRING
        description TEXT
        difficulty STRING
        test_cases JSONB
        created_at TIMESTAMP
    }
    
    SUBMISSIONS {
        id UUID
        user_id UUID
        exercise_id UUID
        code TEXT
        result JSONB
        passed BOOLEAN
        created_at TIMESTAMP
    }
    
    ENROLLMENTS {
        id UUID
        user_id UUID
        course_id UUID
        progress JSONB
        completed BOOLEAN
        created_at TIMESTAMP
    }
    
    BADGES {
        id UUID
        name STRING
        description TEXT
        icon STRING
        condition JSONB
        created_at TIMESTAMP
    }
    
    ACHIEVEMENTS {
        id UUID
        user_id UUID
        badge_id UUID
        earned_at TIMESTAMP
    }
```

### 6.2 Data Definition Language
```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT DEFAULT 'free',
  created_at TIMESTAMP DEFAULT now()
);

-- Create courses table
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  level TEXT,
  thumbnail TEXT,
  created_at TIMESTAMP DEFAULT now()
);

-- Create lessons table
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID REFERENCES courses(id),
  title TEXT NOT NULL,
  content TEXT,
  "order" INTEGER,
  created_at TIMESTAMP DEFAULT now()
);

-- Create exercises table
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lesson_id UUID REFERENCES lessons(id),
  title TEXT NOT NULL,
  description TEXT,
  difficulty TEXT,
  test_cases JSONB,
  created_at TIMESTAMP DEFAULT now()
);

-- Create submissions table
CREATE TABLE submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  exercise_id UUID REFERENCES exercises(id),
  code TEXT,
  result JSONB,
  passed BOOLEAN,
  created_at TIMESTAMP DEFAULT now()
);

-- Create enrollments table
CREATE TABLE enrollments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  course_id UUID REFERENCES courses(id),
  progress JSONB,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

-- Create badges table
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  condition JSONB,
  created_at TIMESTAMP DEFAULT now()
);

-- Create achievements table
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  badge_id UUID REFERENCES badges(id),
  earned_at TIMESTAMP DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Public access to courses" ON courses FOR SELECT USING (true);
CREATE POLICY "Public access to lessons" ON lessons FOR SELECT USING (true);
CREATE POLICY "Public access to exercises" ON exercises FOR SELECT USING (true);
CREATE POLICY "Public access to badges" ON badges FOR SELECT USING (true);

CREATE POLICY "Users can view own submissions" ON submissions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create submissions" ON submissions FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own enrollments" ON enrollments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create enrollments" ON enrollments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own enrollments" ON enrollments FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own achievements" ON achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- Grant permissions
GRANT SELECT ON courses TO anon;
GRANT SELECT ON lessons TO anon;
GRANT SELECT ON exercises TO anon;
GRANT SELECT ON badges TO anon;

GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON submissions TO authenticated;
GRANT ALL PRIVILEGES ON enrollments TO authenticated;
GRANT ALL PRIVILEGES ON achievements TO authenticated;

-- Insert sample data
INSERT INTO courses (title, description, category, level, thumbnail) VALUES
('Python基础', 'Python编程入门课程，适合零基础学生', '编程基础', '初级', 'python-basics.jpg'),
('数据分析基础', '使用Python进行数据分析的核心概念', '数据分析', '初级', 'data-analysis-basics.jpg'),
('数据可视化', '使用Matplotlib和Seaborn创建专业图表', '数据可视化', '中级', 'data-visualization.jpg'),
('商务数据分析', '应用数据分析解决商业问题', '商务分析', '高级', 'business-analytics.jpg');

INSERT INTO badges (name, description, icon) VALUES
('Python新手', '完成Python基础课程', 'python-badge.png'),
('数据分析入门', '完成数据分析基础课程', 'data-analysis-badge.png'),
('可视化专家', '完成数据可视化课程', 'visualization-badge.png'),
('商务分析师', '完成商务数据分析课程', 'business-analytics-badge.png'),
('练习达人', '完成10个练习', 'practice-badge.png'),
('挑战大师', '完成5个编码挑战', 'challenge-badge.png');
