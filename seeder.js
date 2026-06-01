const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Employee = require('./models/Employee');

// Load env vars
dotenv.config();

// Sample dataset of 30 diverse employees
const employees = [
  {
    name: "Aarav Sharma",
    email: "aarav.sharma@teamora.com",
    role: "Senior Software Engineer",
    department: "Engineering",
    salary: 1650000,
    status: "Active",
    joinDate: new Date("2023-04-12"),
    avatarUrl: ""
  },
  {
    name: "Priya Patel",
    email: "priya.patel@teamora.com",
    role: "Lead UX Designer",
    department: "Design",
    salary: 1420000,
    status: "Active",
    joinDate: new Date("2023-08-19"),
    avatarUrl: ""
  },
  {
    name: "Rohan Mehta",
    email: "rohan.mehta@teamora.com",
    role: "Product Manager",
    department: "Engineering",
    salary: 1950000,
    status: "Active",
    joinDate: new Date("2022-11-05"),
    avatarUrl: ""
  },
  {
    name: "Aisha Khan",
    email: "aisha.khan@teamora.com",
    role: "HR Manager",
    department: "HR",
    salary: 950000,
    status: "Active",
    joinDate: new Date("2024-01-15"),
    avatarUrl: ""
  },
  {
    name: "Vikram Singh",
    email: "vikram.singh@teamora.com",
    role: "Sales Director",
    department: "Sales",
    salary: 2200000,
    status: "Active",
    joinDate: new Date("2022-03-22"),
    avatarUrl: ""
  },
  {
    name: "Sneha Nair",
    email: "sneha.nair@teamora.com",
    role: "Marketing Analyst",
    department: "Marketing",
    salary: 780000,
    status: "On Leave",
    joinDate: new Date("2024-03-10"),
    avatarUrl: ""
  },
  {
    name: "Amit Gupta",
    email: "amit.gupta@teamora.com",
    role: "DevOps Specialist",
    department: "Engineering",
    salary: 1800000,
    status: "Active",
    joinDate: new Date("2023-06-01"),
    avatarUrl: ""
  },
  {
    name: "Neha Joshi",
    email: "neha.joshi@teamora.com",
    role: "Financial Controller",
    department: "Finance",
    salary: 2100000,
    status: "Active",
    joinDate: new Date("2021-09-14"),
    avatarUrl: ""
  },
  {
    name: "Kabir Malhotra",
    email: "kabir.malhotra@teamora.com",
    role: "Frontend Developer",
    department: "Engineering",
    salary: 1100000,
    status: "Active",
    joinDate: new Date("2024-02-28"),
    avatarUrl: ""
  },
  {
    name: "Ananya Roy",
    email: "ananya.roy@teamora.com",
    role: "Visual Designer",
    department: "Design",
    salary: 850000,
    status: "Active",
    joinDate: new Date("2024-05-02"),
    avatarUrl: ""
  },
  {
    name: "Karan Verma",
    email: "karan.verma@teamora.com",
    role: "Backend Engineer",
    department: "Engineering",
    salary: 1250000,
    status: "Active",
    joinDate: new Date("2023-10-11"),
    avatarUrl: ""
  },
  {
    name: "Meera Reddy",
    email: "meera.reddy@teamora.com",
    role: "SEO Strategist",
    department: "Marketing",
    salary: 720000,
    status: "Active",
    joinDate: new Date("2023-12-05"),
    avatarUrl: ""
  },
  {
    name: "Arjun Banerjee",
    email: "arjun.banerjee@teamora.com",
    role: "Account Executive",
    department: "Sales",
    salary: 980000,
    status: "Active",
    joinDate: new Date("2024-01-20"),
    avatarUrl: ""
  },
  {
    name: "Shreya Ghoshal",
    email: "shreya.g@teamora.com",
    role: "Talent Acquisition Specialist",
    department: "HR",
    salary: 820000,
    status: "Active",
    joinDate: new Date("2023-07-04"),
    avatarUrl: ""
  },
  {
    name: "Aditya Goel",
    email: "aditya.goel@teamora.com",
    role: "Cloud Architect",
    department: "Engineering",
    salary: 2450000,
    status: "Active",
    joinDate: new Date("2022-08-15"),
    avatarUrl: ""
  },
  {
    name: "Diya Sen",
    email: "diya.sen@teamora.com",
    role: "UI/UX Researcher",
    department: "Design",
    salary: 950000,
    status: "On Leave",
    joinDate: new Date("2023-09-30"),
    avatarUrl: ""
  },
  {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@teamora.com",
    role: "Business Analyst",
    department: "Finance",
    salary: 1350000,
    status: "Active",
    joinDate: new Date("2023-02-14"),
    avatarUrl: ""
  },
  {
    name: "Aparna Rao",
    email: "aparna.rao@teamora.com",
    role: "Sales Representative",
    department: "Sales",
    salary: 650000,
    status: "Terminated",
    joinDate: new Date("2022-05-18"),
    avatarUrl: ""
  },
  {
    name: "Siddharth Das",
    email: "siddharth.das@teamora.com",
    role: "QA Automation Engineer",
    department: "Engineering",
    salary: 920000,
    status: "Active",
    joinDate: new Date("2024-04-01"),
    avatarUrl: ""
  },
  {
    name: "Tanvi Hegde",
    email: "tanvi.hegde@teamora.com",
    role: "Content Writer",
    department: "Marketing",
    salary: 680000,
    status: "Active",
    joinDate: new Date("2023-11-22"),
    avatarUrl: ""
  },
  {
    name: "Vivek Oberoi",
    email: "vivek.oberoi@teamora.com",
    role: "HR Operations Associate",
    department: "HR",
    salary: 600000,
    status: "Active",
    joinDate: new Date("2024-03-01"),
    avatarUrl: ""
  },
  {
    name: "Riya Saxena",
    email: "riya.saxena@teamora.com",
    role: "Mobile App Developer",
    department: "Engineering",
    salary: 1400000,
    status: "Active",
    joinDate: new Date("2023-05-25"),
    avatarUrl: ""
  },
  {
    name: "Gaurav Kapoor",
    email: "gaurav.kapoor@teamora.com",
    role: "Brand Specialist",
    department: "Marketing",
    salary: 880000,
    status: "Active",
    joinDate: new Date("2023-01-10"),
    avatarUrl: ""
  },
  {
    name: "Nisha Pillai",
    email: "nisha.pillai@teamora.com",
    role: "Art Director",
    department: "Design",
    salary: 1750000,
    status: "Active",
    joinDate: new Date("2022-06-30"),
    avatarUrl: ""
  },
  {
    name: "Manish Pandey",
    email: "manish.pandey@teamora.com",
    role: "Investment Analyst",
    department: "Finance",
    salary: 1550000,
    status: "Active",
    joinDate: new Date("2023-03-18"),
    avatarUrl: ""
  },
  {
    name: "Kriti Sanon",
    email: "kriti.sanon@teamora.com",
    role: "Sales Executive",
    department: "Sales",
    salary: 750000,
    status: "Active",
    joinDate: new Date("2024-02-10"),
    avatarUrl: ""
  },
  {
    name: "Abhishek Bachchan",
    email: "abhishek.b@teamora.com",
    role: "Systems Administrator",
    department: "Engineering",
    salary: 1050000,
    status: "Active",
    joinDate: new Date("2022-10-24"),
    avatarUrl: ""
  },
  {
    name: "Pooja Hegde",
    email: "pooja.hegde@teamora.com",
    role: "Payroll Executive",
    department: "HR",
    salary: 700000,
    status: "Active",
    joinDate: new Date("2024-05-15"),
    avatarUrl: ""
  },
  {
    name: "Sanjay Dutt",
    email: "sanjay.dutt@teamora.com",
    role: "Lead Sales Consultant",
    department: "Sales",
    salary: 1600000,
    status: "Terminated",
    joinDate: new Date("2021-08-01"),
    avatarUrl: ""
  },
  {
    name: "Shraddha Kapoor",
    email: "shraddha.k@teamora.com",
    role: "Social Media Manager",
    department: "Marketing",
    salary: 790000,
    status: "Active",
    joinDate: new Date("2023-07-28"),
    avatarUrl: ""
  }
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for database seeding...");

    // Clear existing employees
    await Employee.deleteMany({});
    console.log("Cleared existing employee records.");

    // Seed mock data
    await Employee.insertMany(employees);
    console.log(`Seeded ${employees.length} mock employee records successfully.`);

    // Disconnect Mongoose
    await mongoose.disconnect();
    console.log("Disconnected from database. Seeding operation complete.");
    process.exit(0);
  } catch (error) {
    console.error("Database Seeding Error:", error);
    process.exit(1);
  }
};

seedDB();
