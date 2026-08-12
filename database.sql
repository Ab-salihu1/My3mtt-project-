/* =====================================================
   FUSTA RESULT MANAGEMENT PORTAL
   DATABASE SCHEMA
   ===================================================== */


/* =========================================
   USERS
   ========================================= */

CREATE TABLE IF NOT EXISTS users (

    id SERIAL PRIMARY KEY,

    email VARCHAR(150) UNIQUE NOT NULL,

    password_hash TEXT NOT NULL,

    role VARCHAR(30) NOT NULL DEFAULT 'student',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


/* =========================================
   STUDENTS
   ========================================= */

CREATE TABLE IF NOT EXISTS students (

    id SERIAL PRIMARY KEY,

    user_id INTEGER UNIQUE
        REFERENCES users(id)
        ON DELETE CASCADE,

    matric_number VARCHAR(50) UNIQUE NOT NULL,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    department VARCHAR(150) NOT NULL,

    faculty VARCHAR(150),

    level VARCHAR(30),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


/* =========================================
   ACADEMIC SESSIONS
   ========================================= */

CREATE TABLE IF NOT EXISTS academic_sessions (

    id SERIAL PRIMARY KEY,

    session_name VARCHAR(20) UNIQUE NOT NULL,

    is_current BOOLEAN DEFAULT FALSE

);


/* =========================================
   COURSES
   ========================================= */

CREATE TABLE IF NOT EXISTS courses (

    id SERIAL PRIMARY KEY,

    course_code VARCHAR(30) UNIQUE NOT NULL,

    course_title VARCHAR(200) NOT NULL,

    credit_unit INTEGER NOT NULL,

    department VARCHAR(150),

    level VARCHAR(30)

);


/* =========================================
   RESULTS
   ========================================= */

CREATE TABLE IF NOT EXISTS results (

    id SERIAL PRIMARY KEY,

    student_id INTEGER NOT NULL
        REFERENCES students(id)
        ON DELETE CASCADE,

    course_id INTEGER NOT NULL
        REFERENCES courses(id)
        ON DELETE CASCADE,

    session_id INTEGER NOT NULL
        REFERENCES academic_sessions(id),

    semester VARCHAR(20) NOT NULL,

    score DECIMAL(5,2) NOT NULL,

    grade VARCHAR(2) NOT NULL,

    grade_point DECIMAL(3,2) NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    UNIQUE (
        student_id,
        course_id,
        session_id,
        semester
    )

);

INSERT INTO academic_sessions
(session_name, is_current)

VALUES
('2023/2024', FALSE),
('2024/2025', FALSE),
('2025/2026', TRUE)

ON CONFLICT (session_name)
DO NOTHING;

INSERT INTO courses
(course_code, course_title, credit_unit, department, level)

VALUES

(
    'CSC301',
    'Web Development',
    3,
    'Computer Science',
    '300'
),

(
    'CSC303',
    'Database Systems',
    3,
    'Computer Science',
    '300'
),

(
    'CSC305',
    'Data Structures and Algorithms',
    3,
    'Computer Science',
    '300'
),

(
    'MTH301',
    'Mathematics III',
    3,
    'Computer Science',
    '300'
),

(
    'GST301',
    'Entrepreneurship Studies',
    2,
    'Computer Science',
    '300'
),

(
    'CSC307',
    'Computer Networks',
    2,
    'Computer Science',
    '300'
),

(
    'CSC309',
    'Operating Systems',
    2,
    'Computer Science',
    '300'
)

ON CONFLICT (course_code)
DO NOTHING;