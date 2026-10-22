
import dotenv from "dotenv";
import { sequelize } from "./backend/config/mysql";
import { Admin, Teacher, Student, Parent, Announcement } from "./backend/models";
import bcrypt from "bcryptjs";

dotenv.config();

async function seedDatabase() {
  try {
    console.log("Connecting to database...");
    await sequelize.authenticate();
    console.log("Database connection successful!");

    console.log("Syncing database tables...");
    await sequelize.sync({ alter: true });
    console.log("Tables synced!");

    console.log("Seeding database...");
    const hashedPassword = await bcrypt.hash("password123", 10);

    // Check if admin already exists
    let admin = await Admin.findOne({ where: { email: "admin@school.edu" } });
    if (!admin) {
      admin = await Admin.create({
        id: "admin-1",
        email: "admin@school.edu",
        password: hashedPassword,
        displayName: "School Admin",
      });
      console.log("✅ Admin created: admin@school.edu / password123");
    } else {
      console.log("ℹ️ Admin already exists");
    }

    // Check if teacher already exists
    let teacher = await Teacher.findOne({ where: { email: "teacher@school.edu" } });
    if (!teacher) {
      teacher = await Teacher.create({
        userId: "teacher-1",
        email: "teacher@school.edu",
        password: hashedPassword,
        displayName: "Mr. John Smith",
        isApproved: true,
      });
      console.log("✅ Teacher created: teacher@school.edu / password123");
    } else {
      console.log("ℹ️ Teacher already exists");
    }

    // Check if student already exists
    let student = await Student.findOne({ where: { email: "student@school.edu" } });
    if (!student) {
      student = await Student.create({
        userId: "student-1",
        email: "student@school.edu",
        password: hashedPassword,
        displayName: "Jane Doe",
        studentId: "STU-2024-001",
      });
      console.log("✅ Student created: student@school.edu / password123");
    } else {
      console.log("ℹ️ Student already exists");
    }

    // Check if parent already exists
    let parent = await Parent.findOne({ where: { email: "parent@school.edu" } });
    if (!parent) {
      parent = await Parent.create({
        userId: "parent-1",
        email: "parent@school.edu",
        password: hashedPassword,
        displayName: "Robert Doe",
        linkedStudentIds: ["STU-2024-001"],
      });
      console.log("✅ Parent created: parent@school.edu / password123");
    } else {
      console.log("ℹ️ Parent already exists");
    }

    // Seed Announcements
    const annCount = await Announcement.count();
    if (annCount === 0) {
      const now = new Date();
      await Announcement.bulkCreate([
        {
          senderId: "admin-1",
          senderType: "admin",
          title: "Welcome to the 2026/27 Academic Year!",
          content: "We are excited to welcome all students, teachers, and parents to another great academic year. Please review the academic calendar and ensure all registration materials are submitted by the end of the first week.",
          type: "registration",
          audience: "all",
          targetUserIds: [],
          isRead: [],
          createdAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
          updatedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000),
        },
        {
          senderId: "admin-1",
          senderType: "admin",
          title: "Parent-Teacher Conference - Save the Date",
          content: "Our first Parent-Teacher conference will be held on Friday, October 2nd from 2:00 PM to 6:00 PM. This is a great opportunity to discuss your child's progress with their teachers. Light refreshments will be served in the main hall.",
          type: "parent_meeting",
          audience: "parents",
          targetUserIds: [],
          isRead: [],
          createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
          updatedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
        },
        {
          senderId: "teacher-1",
          senderType: "teacher",
          title: "Midterm Examinations Schedule Posted",
          content: "The midterm examination schedule for Grades 9-12 has been posted. Please review the timetable carefully and ensure you are in the correct examination room 15 minutes before each exam. Remember to bring your student ID card.",
          type: "student_meeting",
          audience: "students",
          targetUserIds: [],
          isRead: [],
          createdAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
          updatedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
        },
        {
          senderId: "admin-1",
          senderType: "admin",
          title: "All Staff Meeting - Monday Morning",
          content: "There will be an all-teachers and staff meeting this coming Monday morning at 7:30 AM in the conference room. Agenda includes academic calendar review, student support initiatives, and extracurricular activity planning. Attendance is mandatory.",
          type: "teacher_meeting",
          audience: "teachers",
          targetUserIds: [],
          isRead: [],
          createdAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
          updatedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000),
        },
        {
          senderId: "teacher-1",
          senderType: "teacher",
          title: "Important: Grade 12 Chemistry Lab Tomorrow",
          content: "This is a reminder for all Grade 12 students that our Chemistry practical lab is scheduled for tomorrow. Please wear appropriate lab attire and bring your lab notebooks. The lab session will be held in Science Lab 4 from 9:00 AM to 11:00 AM.",
          type: "other",
          audience: "specific_student",
          targetUserIds: ["student-1"],
          isRead: [],
          createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
          updatedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
        },
      ]);
      console.log("✅ 5 sample announcements created");
    } else {
      console.log(`ℹ️ Announcements already exist (${annCount} records)`);
    }

    console.log("\n✅ Database seeding completed!");
    console.log("\nYou can now log in with:");
    console.log("  - admin@school.edu / password123");
    console.log("  - teacher@school.edu / password123");
    console.log("  - student@school.edu / password123");
    console.log("  - parent@school.edu / password123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
