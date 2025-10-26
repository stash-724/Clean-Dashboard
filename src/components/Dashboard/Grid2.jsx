// import React from 'react'

// const Grid2 = () => {
//     return (
//         <div className="grid grid-cols-2 gap-[16px]" style={{
//             width: '432px',
//             height: '252px',
//             minWidth: '400px',
//             padding: '24px',
//             opacity: 1,
//             borderRadius: '16px',
//             background: 'var(--Primary-Light, #F7F9FB)',
//             transform: 'rotate(0deg)'
//         }}>
//         </div>
//     )
// }

// export default Grid2
const Grid2 = () => {
  return (
    <div
      className="flex items-center justify-center p-6 rounded-2xl bg-[#F7F9FB] border border-[#1C1C1C1A]"
      style={{ width: "432px", height: "252px" }}
    >
      <img
        src="./src/assets/dashboard/chart-projections.png"
        alt="Projections vs Actuals"
        className="w-full h-full object-contain rounded-lg"
      />
    </div>
  );
};
export default Grid2;
