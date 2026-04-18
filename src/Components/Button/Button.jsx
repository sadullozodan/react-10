

export default function Button(params){
    const {child} = params
    return <>   
    <button className="w-[220px] h-[50px] text-[white] rounded-[20px] text-[18px] mt-[10px] ml-[10px] bg-[#DB4444]">{child}</button>

    </>
}