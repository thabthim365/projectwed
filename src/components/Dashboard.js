export default function Dashboard() {
  const chartData = [
    { month: "JAN", height: "h-20" },
    { month: "MAR", height: "h-28" },
    { month: "MAY", height: "h-24" },
    { month: "JUL", height: "h-36" },
    { month: "SEP", height: "h-32" },
    { month: "NOV", height: "h-44" },
  ];

  return (
    <div className="relative group">
      {/* Background Glow Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>

      {/* Main Card Container */}
      <div className="relative bg-[#0d1017] border border-slate-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-sm">
        {/* Window Bar Header */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
        </div>

        {/* Card Content Stats */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-slate-400 text-xs tracking-wider uppercase">
              Total Growth
            </p>
            <h3 className="text-3xl font-bold text-white mt-1">84.6%</h3>
          </div>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2.5 py-1 rounded-full font-medium">
            +24.5%
          </span>
        </div>

        {/* Bar Chart Section */}
        <div className="h-48 flex items-end justify-between gap-3 pt-4 border-t border-slate-800/50">
          {chartData.map((bar, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
            >
              <div
                className={`w-full ${bar.height} bg-gradient-to-t from-violet-600 to-cyan-400 rounded-md transition-all duration-300 hover:brightness-125`}
              />
              <span className="text-[10px] font-medium text-slate-500 uppercase">
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
