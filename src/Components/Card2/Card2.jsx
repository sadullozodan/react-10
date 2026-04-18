


export default function Card2(params){
    const {img , title,child,color} = params
    return <>   
    <div className="w-[200px] h-[220px] rounded-[20px] border-[1px] border-[#E0E0E0] bg-[color] flex flex-col items-center pt-[50px]">
        <img className="w-[100px] h-[100px] " src={img} alt="" />
        <h1 className="text-[18px] mt-[10px] ml-[10px]">{title}</h1>
        <div className="flex gap-[20px] mt-[10px] ml-[10px]">
            {child}
        </div>
    </div>
    </>
}
