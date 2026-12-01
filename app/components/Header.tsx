
export default function Header({
  onMenuClick,
}: {
  onMenuClick: () => void;
}) {

  return (

    <header className="min-h-20 bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between gap-3">

      {/* Left Section */}
      <div className="flex items-center gap-3 min-w-0">

        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden text-2xl text-gray-700"
          aria-label="Open menu"
        >
          ☰
        </button>

        <div className="min-w-0">

          <h1 className="text-base sm:text-xl font-bold text-gray-800 truncate">
            Employee Management System
          </h1>

          <p className="hidden sm:block text-sm text-gray-500">
            Manage your organization
          </p>

        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0">

        <button className="text-xl">
          🔔
        </button>

        <div className="flex items-center gap-2 sm:gap-3">

          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold">
            BM
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Admin
            </p>

            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

        </div>

      </div>

    </header>

  );
}
