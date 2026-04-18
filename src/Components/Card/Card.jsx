


export default function Card(parama){
    const {img,title,price,star,child} = parama
    return <>
    <div className="w-[300px] h-[420px] bg-[#F5F5F5] rounded-[20px]">
        <img className="w-[300px] h-[300px] rounded-tl-[20px] rounded-tr-[20px]" src={img} alt="" />
        <h1 className="text-[18px] mt-[10px] ml-[10px]">{title}</h1>
        <div className="flex gap-[10px]">
        <h1 className="text-[20px] mt-[10px] ml-[10px] text-[red]">{price}</h1>
        <h1 className="text-[18px] mt-[10px] ml-[10px] line-through">{price}</h1>
        </div>
        <h1 className="text-[18px] mt-[10px] ml-[10px]">{star}</h1>
        <div className="flex gap-[20px] mt-[10px] ml-[10px]">
            {child}
        </div>
    </div>
    </>
}