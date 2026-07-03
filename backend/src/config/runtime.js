export const runtime = {
  dbAvailable: true,
  dataMode: 'mysql'
};

export const demoAdmin = {
  id: 1,
  name: process.env.ADMIN_NAME || 'Admin User',
  email: process.env.ADMIN_EMAIL || 'admin@example.com',
  password: process.env.ADMIN_PASSWORD || 'Admin@12345',
  role: 'admin'
};

export const demoTeacher = {
  id: 2,
  name: process.env.TEACHER_NAME || 'John Rivera',
  email: process.env.TEACHER_EMAIL || 'teacher@example.com',
  password: process.env.TEACHER_PASSWORD || 'Teacher@12345',
  role: 'teacher'
};
