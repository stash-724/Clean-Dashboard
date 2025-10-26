const Grid1 = () => {
    return (
        <div className="grid grid-cols-2 gap-[28px]" style={{ width: '432px', height: '252px' }}>
            {/* Rectangle 1 */}
            <div className="p-6 rounded-2xl gap-2 bg-[#E3F5FF] w-[202px] h-28 flex flex-col text-[#1C1C1C]">
                <div className="font-semibold text-sm">Customers</div>
                <div className="flex justify-between items-center">
                    <div className="font-semibold text-2xl gap-1 ">3,781</div>
                    <div className="flex rounded-lg gap-1">
                        <div className="text-xs">+11.01%</div>
                        <img src="../src/assets/ArrowRise.svg" alt="ArrowRise" className='h-4 w-4' />
                    </div>
                </div>
            </div>
            <div className="p-6 rounded-2xl gap-2 bg-[#F7F9FB] w-[202px] h-28 flex flex-col text-[#1C1C1C]">
                <div className="font-semibold text-sm">Orders</div>
                <div className="flex justify-between items-center">
                    <div className="font-semibold text-2xl gap-1 ">1,219</div>
                    <div className="flex gap-1 rounded-lg">
                        <div className="text-xs">-0.03%</div>
                        <img src="../src/assets/ArrowFall.svg" alt="ArrowRise" className='h-4 w-4' />
                    </div>
                </div>
            </div>
            <div className="p-6 rounded-2xl gap-2 bg-[#F7F9FB] w-[202px] h-28 flex flex-col text-[#1C1C1C]">
                <div className="font-semibold text-sm p-0.5">Revenue</div>
                <div className="flex justify-between items-center">
                    <div className="font-semibold text-2xl gap-1 ">$695</div>
                    <div className="flex gap-1 rounded-lg">
                        <div className="text-xs">+15.03%</div>
                        <img src="../src/assets/ArrowRise.svg" alt="ArrowRise" className='h-4 w-4' />
                    </div>
                </div>
            </div>
            <div className="p-6 rounded-2xl gap-2 bg-[#E5ECF6] w-[202px] h-28 flex flex-col text-[#1C1C1C]">
                <div className="font-semibold text-sm">Growth</div>
                <div className="flex justify-between items-center">
                    <div className="font-semibold text-2xl gap-1 ">30.1%</div>
                    <div className="flex gap-1 rounded-lg">
                        <div className="text-xs">+6.08%</div>
                        <img src="../src/assets/ArrowRise.svg" alt="ArrowRise" className='h-4 w-4' />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Grid1
