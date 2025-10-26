// import React from 'react'

// const Grid3 = () => {
//     return (
//         <div className='flex flex-col gap-7' >
//             <div className="flex gap-7" style={{ width: '892px' }}>
//                 {/* Rectangle 1 */}
//                 <div className="bg-[#F7F9FB] rounded-lg flex items-center justify-center text-sm"
//                     style={{ width: '662px', height: '318px' }}>
//                     Item 1
//                 </div>

//                 {/* Rectangle 2 */}
//                 <div className="bg-white border border-gray-200 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600"
//                     style={{ width: '202px', height: '318px' }}>
//                     Item 2
//                 </div>
//             </div>
//             <div className="flex gap-7" style={{ width: '892px' }}>
//                 {/* Rectangle 1 */}
//                 <div className="bg-[#F7F9FB] rounded-lg flex items-center justify-center text-sm"
//                     style={{ width: '662px', height: '336px' }}>
//                     Item 1
//                 </div>

//                 {/* Rectangle 2 */}
//                 <div className="bg-white border border-gray-200 rounded-lg flex items-center justify-center text-sm font-medium text-gray-600"
//                     style={{ width: '202px', height: '344px' }}>
//                     Item 2
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Grid3;
import { motion } from "framer-motion";
const Grid3 = () => {
    return (
        <div className="flex flex-col gap-7">
            {/* Row 1 — Revenue + Map */}
            <div className="flex gap-7" style={{ width: "892px" }}>
                {/* Revenue Line Chart */}
                <div
                    className="bg-[#F7F9FB] rounded-lg border border-[#1C1C1C1A] flex items-center justify-center text-sm"
                    style={{ width: "662px", height: "318px" }}
                >
                    <motion.img
                        src="./src/assets/dashboard/chart-revenue.png"
                        alt="Revenue chart"
                        className="w-full h-full object-contain rounded-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                </div>

                {/* Map */}
                <div
                    className="bg-[#FFFFFF] border border-[#1C1C1C1A] rounded-lg flex items-center justify-center text-sm font-medium text-gray-600"
                    style={{ width: "202px", height: "318px" }}
                >
                    <motion.img
                        src="./src/assets/dashboard/map-location.png"
                        alt="Revenue by Location"
                        className="w-full h-full object-contain rounded-lg"  
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                </div>
            </div>

            {/* Row 2 — Table + Donut */}
            <div className="flex gap-7" style={{ width: "892px" }}>
                {/* Table */}
                <div
                    className="bg-[#F7F9FB] rounded-lg border border-[#1C1C1C1A] flex items-center justify-center text-sm"
                    style={{ width: "662px", height: "336px" }}
                >
                    <motion.img
                        src="./src/assets/dashboard/table-products.png"
                        alt="Top Selling Products"
                        className="w-full h-full object-contain rounded-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                </div>

                {/* Donut Chart */}
                <div
                    className="bg-[#FFFFFF] border border-[#1C1C1C1A] rounded-lg flex items-center justify-center text-sm font-medium text-gray-600"
                    style={{ width: "202px", height: "336px" }}
                >
                    <motion.img
                        src="./src/assets/dashboard/donut-sales.png"
                        alt="Total Sales"
                        className="w-full h-full object-contain rounded-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    />
                </div>
            </div>
        </div>
    );
};
export default Grid3;
