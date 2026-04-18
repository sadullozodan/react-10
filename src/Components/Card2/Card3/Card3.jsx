



export default function Card3(props) {
  const { avatar, title, price, oldPrice, star, children, onDelete, id,child } = props;

  return (
    <div className="w-[320px] h-[420px] border-[1px] rounded-[20px]">
      
      <img className="w-[300px] h-[300px] rounded-3xl" src={avatar} alt="" />

      <h1 className="text-[18px]  ml-[10px]">{title}</h1>

      <div className="flex gap-[10px]">
        <h1 className="text-[10px] mt-[10px] ml-[10px] text-red-500">
          {price}
        </h1>

        <h1 className="text-[18px] mt-[10px] ml-[10px] line-through">
          {oldPrice}
        </h1>
      </div>

      <h1 className="text-[18px] mt-[10px] ml-[10px]">{star}</h1>

      <div className="flex gap-[20px] mt-[10px] ml-[10px]">
        {children}
      </div>

      <div className="flex mt-[10px]">
      </div>
    </div>
  );
}