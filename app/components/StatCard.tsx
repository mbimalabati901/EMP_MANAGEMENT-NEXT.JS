
type StatCardProps = {
  title: string;
  value: number;
  description: string;
  icon: string;
  color: string;
};

export default function StatCard({
  title,
  value,
  description,
  icon,
  color,
}: StatCardProps) {

  return (

    <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-gray-800 mt-2">
            {value}
          </h2>

          <p className="text-xs text-gray-400 mt-2">
            {description}
          </p>

        </div>

        <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center text-2xl`}>
          {icon}
        </div>

      </div>

    </div>

  );
}
