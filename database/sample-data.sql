USE student_management;

-- The admin account is generated securely by `npm run seed:admin --prefix backend`
-- after backend dependencies are installed.

INSERT INTO students (student_id, first_name, last_name, email, phone, date_of_birth, gender, address, guardian_name, guardian_phone, admission_date, status) VALUES
('STU-2026-0001', 'Ava', 'Patel', 'ava.patel@example.com', '555-0101', '2010-05-14', 'Female', '41 Maple Street', 'Rina Patel', '555-1101', '2026-01-10', 'Active'),
('STU-2026-0002', 'Noah', 'Johnson', 'noah.johnson@example.com', '555-0102', '2009-09-22', 'Male', '12 Oak Avenue', 'Mia Johnson', '555-1102', '2026-01-10', 'Active'),
('STU-2026-0003', 'Sophia', 'Chen', 'sophia.chen@example.com', '555-0103', '2010-11-03', 'Female', '8 Pine Road', 'Li Chen', '555-1103', '2026-01-10', 'Active');

INSERT INTO courses (code, name, description, credits, teacher_name) VALUES
('MATH101', 'Mathematics', 'Foundational algebra, geometry, and problem solving.', 4, 'Dr. Rivera'),
('SCI101', 'Science', 'Physics, chemistry, and life science foundations.', 4, 'Ms. Brooks'),
('ENG101', 'English', 'Reading comprehension, grammar, and writing.', 3, 'Mr. Allen');

INSERT INTO enrollments (student_id, course_id)
SELECT s.id, c.id FROM students s JOIN courses c WHERE c.code IN ('MATH101', 'SCI101');

INSERT INTO attendance (student_id, course_id, attendance_date, status, remarks, marked_by)
SELECT s.id, c.id, '2026-06-01', 'Present', 'On time', 1 FROM students s JOIN courses c ON c.code = 'MATH101';

INSERT INTO attendance (student_id, course_id, attendance_date, status, marked_by)
SELECT s.id, c.id, '2026-06-02', CASE WHEN s.student_id = 'STU-2026-0002' THEN 'Absent' ELSE 'Present' END, 1
FROM students s JOIN courses c ON c.code = 'SCI101';

INSERT INTO results (student_id, course_id, exam_name, exam_date, marks_obtained, max_marks, grade, remarks)
SELECT s.id, c.id, 'Mid Term', '2026-06-15', 86, 100, 'B', 'Good progress' FROM students s JOIN courses c ON c.code = 'MATH101' WHERE s.student_id = 'STU-2026-0001';

INSERT INTO results (student_id, course_id, exam_name, exam_date, marks_obtained, max_marks, grade, remarks)
SELECT s.id, c.id, 'Mid Term', '2026-06-15', 93, 100, 'A', 'Excellent work' FROM students s JOIN courses c ON c.code = 'SCI101' WHERE s.student_id = 'STU-2026-0003';
