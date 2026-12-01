
import { employees } from "../data/employees";

export default function EmployeeTable() {

  return (

    <div className="bg-white border border-gray-100 rounded-xl shadow-sm mt-8">

      {/* Table Heading */}

      <div className="p-5 border-b border-gray-100">

        <h2 className="text-lg font-bold text-gray-800">
          Recent Employees
        </h2>

        <p className="text-sm text-gray-500 mt-1">
          Employee information and current status
        </p>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50">

            <tr>
              <th className="p-4 text-sm text-gray-500">Employee</th>
              <th className="p-4 text-sm text-gray-500">Department</th>
              <th className="p-4 text-sm text-gray-500">Designation</th>
              <th className="p-4 text-sm text-gray-500">Status</th>
            </tr>

          </thead>

          <tbody>

            {employees.map((employee) => (

              <tr
                key={employee.id}
                className="border-t border-gray-100 hover:bg-gray-50"
              >

                <td className="p-4">

                  <p className="font-semibold text-gray-800">
                    {employee.name}
                  </p>

                  <p className="text-xs text-gray-500">
                    {employee.email}
                  </p>

                </td>

                <td className="p-4 text-sm text-gray-600">
                  {employee.department}
                </td>

                <td className="p-4 text-sm text-gray-600">
                  {employee.designation}
                </td>

                <td className="p-4">

                  <span className={
                    employee.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : employee.status === "On Leave"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium">
                      {employee.status}
                    </span>
                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}
