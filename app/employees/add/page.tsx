
export default function AddEmployeePage() {

  return (

    <div>

      {/* Page Heading */}

      <div className="mb-8">

        <h1 className="text-2xl font-bold text-gray-800">
          Add New Employee
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Enter employee information to register a new employee.
        </p>

      </div>

      {/* Employee Form */}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 max-w-3xl">

        <form className="space-y-5">

          {/* Employee Name */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employee Name
            </label>

            <input
              type="text"
              placeholder="Enter employee name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Email */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter email address"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Department */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Department
            </label>

            <select className="w-full border border-gray-300 rounded-lg px-4 py-3">
              <option value="">Select Department</option>
              <option value="IT">IT</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          {/* Designation */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Designation
            </label>

            <input
              type="text"
              placeholder="Enter designation"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
            />
          </div>

          {/* Buttons */}

          <div className="flex gap-3 pt-3">

            <button
              type="submit"
              className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800"
            >
              Add Employee
            </button>

            <button
              type="reset"
              className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200"
            >
              Reset
            </button>

          </div>

        </form>

      </div>

    </div>

  );
}
