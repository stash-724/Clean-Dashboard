// import Grid1 from "./src/components/Grid1.jsx"

const MainContent = () => {
  return (
    <main className="w-[948px] bg-[#FFFFFF] px-6 py-6 flex flex-col gap-7">
      
      {/* TOP ROW — Stats + Bar Chart */}
      <div className="grid grid-cols-5 gap-7">
        {/* 4 Stat Cards */}
        {["Customers", "Orders", "Revenue", "Growth"].map((title, i) => (
          <div
            key={i}
            className="flex flex-col justify-center p-4 rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB]"
          >
            <h3 className="text-sm text-[#1C1C1C66] font-inter mb-1">{title}</h3>
            <p className="text-2xl font-semibold text-[#1C1C1C]">3,781</p>
            <p className="text-xs text-[#1C1C1C66] mt-1">+11.01%</p>
          </div>
        ))}

        {/* Chart Card */}
        <div className="col-span-1 row-span-2 flex flex-col justify-center rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB]">
          <h3 className="text-sm text-[#1C1C1C66] font-inter px-4 pt-3">Projections vs Actuals</h3>
          <div className="flex-1 flex items-center justify-center">
            <span className="text-xs text-[#1C1C1C66]">Bar Chart Here</span>
          </div>
        </div>
      </div>

      {/* MIDDLE ROW — Line Chart + Map */}
      <div className="grid grid-cols-[2fr_1fr] gap-7">
        <div className="rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB] p-4">
          <h3 className="text-sm text-[#1C1C1C66] font-inter mb-2">Revenue</h3>
          <div className="w-full h-[240px] flex items-center justify-center text-xs text-[#1C1C1C66]">
            Line Chart
          </div>
        </div>

        <div className="rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB] p-4">
          <h3 className="text-sm text-[#1C1C1C66] font-inter mb-2">Revenue by Location</h3>
          <div className="w-full h-[240px] flex items-center justify-center text-xs text-[#1C1C1C66]">
            World Map
          </div>
        </div>
      </div>

      {/* BOTTOM ROW — Table + Donut Chart */}
      <div className="grid grid-cols-[2fr_1fr] gap-7">
        <div className="rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB] p-4">
          <h3 className="text-sm text-[#1C1C1C66] font-inter mb-3">Top Selling Products</h3>
          <div className="w-full h-[240px] flex items-center justify-center text-xs text-[#1C1C1C66]">
            Product Table
          </div>
        </div>

        <div className="rounded-xl border border-[#1C1C1C1A] bg-[#F9FAFB] p-4">
          <h3 className="text-sm text-[#1C1C1C66] font-inter mb-3">Total Sales</h3>
          <div className="w-full h-[240px] flex items-center justify-center text-xs text-[#1C1C1C66]">
            Donut Chart
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;
