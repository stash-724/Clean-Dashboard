import Grid2 from "./Dashboard/Grid2";
import Grid1 from "./Dashboard/Grid1";
import Grid3 from "./Dashboard/Grid3";
const MainContent = () => {
  return (
    <main className="w-[948px] min-h-screen px-7 py-7 flex flex-col gap-4">
      <div className="px-2 py-1 rounded-lg text-sm font-inter font-semibold leading-5 text-[#1C1C1C]">eCommerce</div>     
      <div className="flex gap-7 flex-col">
        <div className="flex gap-7">
          <Grid1 />
          <Grid2 />
        </div>
        <Grid3 />
      </div>
    </main>
  );
};

export default MainContent;
