
import { employees } from "../data/employees";

export default function EmployeesPage() {

  return (
    <div>

      {/* Page Heading */}

      <div className="mb-8">

        <h1 className="text-2xl font-bold text-gray-800">
          Employee Management
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Manage and view all employee records.
        </p>

      </div>

      {/* Employee Information */}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">

        <h2 className="text-lg font-bold text-gray-800 mb-4">
          All Employees
        </h2>

        <p className="text-gray-500 mb-4">
          Total Employees: {employees.length}
        </p>

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-50">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>

              {employees.map((employee) => (

                <tr key={employee.id} className="border-t">

                  <td className="p-3">{employee.id}</td>

                  <td className="p-3 font-medium">
                    {employee.name}
                  </td>

                  <td className="p-3">
                    {employee.email}
                  </td>

                  <td className="p-3">
                    {employee.department}
                  </td>

                  <td className="p-3">
                    {employee.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}
