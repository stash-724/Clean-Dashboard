const RightBarBox = ({Heading, Box}) => {
    return (
        <div className="gap-2 flex flex-col px-1">
            <div className=" py-2 mb-1 rounded-lg text-sm font-inter font-semibold leading-5 text-[#1C1C1C]">{Heading}</div>
            {Box.map((box) => (
                <div key={box.id} className="flex py-0.5 gap-2 rounded-lg cursor-pointer">
                    <div className={`${Heading === 'Notifications' ? `p-1 w-6 h-6 rounded-lg ${box.id % 2 !== 0 ? 'bg-[#E3F5FF]' : 'bg-[#E5ECF6]'}` : ''}`}>
                        <img src={box.src} alt={box.alt} className={`${Heading === 'Notifications' ? 'w-full h-full object-cover rounded-lg' : 'w-6 h-6 align-top'}`} />
                    </div>
                    <div className="flex flex-col overflow-hidden">
                        <span className="font-inter truncate text-sm font-normal text-[#1C1C1C] leading-5 w-full" title={box.content}>
                            {box.content}
                        </span>
                        <span className="font-inter text-xs font-normal text-[#1C1C1C66] leading-5">
                            {box.sub}
                        </span>

                    </div>
                </div>
            ))}
        </div>
    )
}

export default RightBarBox
