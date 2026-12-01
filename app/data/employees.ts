
export type Employee = {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  status: "Active" | "On Leave" | "Inactive";
};

export const employees: Employee[] = [

  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    department: "IT",
    designation: "Frontend Developer",
    status: "Active",
  },

  {
    id: 2,
    name: "Priya Das",
    email: "priya@gmail.com",
    department: "HR",
    designation: "HR Manager",
    status: "Active",
  },

  {
    id: 3,
    name: "Amit Kumar",
    email: "amit@gmail.com",
    department: "Finance",
    designation: "Accountant",
    status: "On Leave",
  },

  {
    id: 4,
    name: "Sneha Patel",
    email: "sneha@gmail.com",
    department: "Marketing",
    designation: "Marketing Executive",
    status: "Active",
  },

  {
    id: 5,
    name: "Arjun Singh",
    email: "arjun@gmail.com",
    department: "IT",
    designation: "Backend Developer",
    status: "Inactive",
  },

];
