
import StatCard from "../components/StatCard";
import EmployeeTable from "../components/EmployeeTable";
import { employees } from "../data/employees";

export default function DashboardPage() {

  // Calculate employee statistics

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const onLeaveEmployees = employees.filter(
    (employee) => employee.status === "On Leave"
  ).length;

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (

    <div>

      {/* Page Heading */}

      <div className="mb-8">

        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Welcome back! Here's what's happening in your organization.
        </p>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          title="Total Employees"
          value={totalEmployees}
          description="All registered employees"
          icon="👥"
          color="bg-purple-100"
        />

        <StatCard
          title="Active Employees"
          value={activeEmployees}
          description="Currently working"
          icon="✅"
          color="bg-green-100"
        />

        <StatCard
          title="Departments"
          value={departments}
          description="Total departments"
          icon="🏢"
          color="bg-blue-100"
        />

        <StatCard
          title="On Leave"
          value={onLeaveEmployees}
          description="Currently on leave"
          icon="📅"
          color="bg-yellow-100"
        />

      </div>

      {/* Employee Table */}

      <EmployeeTable />

    </div>

  );
}
