// User Roles
// - Administrator
// - Teacher
// - Parent
// - Student
// - Admission Officer
// - Exams Officer
// - Bursar

/**
 * Conceptual Data Model for Users
 * 
 * This model outlines the structure for user data. It will be refined 
 * when a database is implemented.
 */

// Base User Object
const User = {
    userId: '', // Unique identifier for the user
    username: '', // Username for login
    passwordHash: '', // Hashed password for security
    email: '', // Email address of the user
    role: '', // Role of the user (e.g., Administrator, Teacher)
    firstName: '', // User's first name
    lastName: '', // User's last name
    dateRegistered: '', // Date when the user was registered
    // Role-specific attributes will be added based on the user's role
};

// Role-Specific Attributes

// Student
const StudentModel = {
    ...User,
    role: 'Student',
    studentId: '', // Unique identifier for the student
    gradeLevel: '', // Current grade level of the student
    enrolledCourses: [], // List of course IDs the student is enrolled in
    // Add other student-specific attributes here
};

// Teacher
const TeacherModel = {
    ...User,
    role: 'Teacher',
    teacherId: '', // Unique identifier for the teacher
    subjectsTaught: [], // List of subjects the teacher is qualified to teach
    assignedClasses: [], // List of class IDs the teacher is assigned to
    // Add other teacher-specific attributes here
};

// Parent
const ParentModel = {
    ...User,
    role: 'Parent',
    parentId: '', // Unique identifier for the parent
    childrenUserIds: [], // List of student user IDs associated with this parent
    // Add other parent-specific attributes here
};

// Administrator
const AdministratorModel = {
    ...User,
    role: 'Administrator',
    // Add administrator-specific attributes here (e.g., permissions, access levels)
};

// Admission Officer
const AdmissionOfficerModel = {
    ...User,
    role: 'Admission Officer',
    // Add admission officer-specific attributes here (e.g., application management fields)
};

// Exams Officer
const ExamsOfficerModel = {
    ...User,
    role: 'Exams Officer',
    // Add exams officer-specific attributes here (e.g., exam scheduling fields)
};

// Bursar
const BursarModel = {
    ...User,
    role: 'Bursar',
    // Add bursar-specific attributes here (e.g., financial management fields)
};

// Example Usage (Conceptual)
// const newStudent = {
//     ...StudentModel,
//     userId: 'std001',
//     username: 'john.doe',
//     email: 'john.doe@example.com',
//     firstName: 'John',
//     lastName: 'Doe',
//     studentId: 'S1001',
//     gradeLevel: '10',
//     enrolledCourses: ['MATH101', 'SCI101']
// };

// const newTeacher = {
//     ...TeacherModel,
//     userId: 'tch001',
//     username: 'jane.smith',
//     email: 'jane.smith@example.com',
//     firstName: 'Jane',
//     lastName: 'Smith',
//     teacherId: 'T2001',
//     subjectsTaught: ['Mathematics', 'Physics']
// };
