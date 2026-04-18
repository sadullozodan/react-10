import frame1 from "../../assets/image/Frame 560 (1).png"
import gr from "../../assets/image/Group 1000005937.png"
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import Card from "../Card/Card";
import img1 from "../../assets/image/Frame 611.png"
import img2 from "../../assets/image/Frame 612.png"
import img3 from "../../assets/image/Frame 613.png"
import img4 from "../../assets/image/Frame 614.png"
import Button from "../Button/Button";
import Card2 from "../Card2/Card2";
import { IoPhonePortraitOutline } from "react-icons/io5";
import phone from "../../assets/image/Category-CellPhone (1).png"
import comp from "../../assets/image/Category-Computer (1).png"
import smart from "../../assets/image/Category-SmartWatch (1).png"
import camera from "../../assets/image/Category-Camera (1).png"

import rf65 from "../../assets/image/Frame 605.png" 
import rf656 from "../../assets/image/Frame 606.png" 
import rf657 from "../../assets/image/Frame 610.png" 
import rf658 from "../../assets/image/Frame 612.png" 

import fr669 from "../../assets/image/Frame 694.png"


export default  function Content(){
    return <>

     <div className='flex mt-[80px] gap-[50px] ml-[40px] justify-around'>
        <div>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Woman’s Fashion</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Men’s Fashion</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Kids’ Fashion</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Electronics</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Accessories</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Home & Garden</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Beauty</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Sports</h1>
            <h1 className="text-[22px] ml-[10px] mb-[10px]">Outdoors</h1>
        </div>
        <div>
            <img className="w-[1100px]" src={frame1} alt="" />
        </div>
    </div>

    <div className="flex gap-[20px] mt-[80px] ml-[80px]">
        <div className="w-[20px] h-[50px] bg-[red]">
        </div>
        <div>
            <h1 className="mt-[15px] text-[22px] ">Today’s</h1>
        </div>
    </div>

    <div className="flex gap-[20px] mt-[30px] ml-[80px]">
        <h1 className="text-[36px] mt-[30px]">
            Flash Sales
        </h1>
        <img className="w-[300px] ml-[40px] h-[70px] mt-[10px]" src={gr} alt="" />
        <div className="flex gap-[20px] justify-end ml-[730px]">
            <FaRegArrowAltCircleLeft  className="w-[50px] h-[50px] mt-[20px]"/>
            <FaRegArrowAltCircleRight className="w-[50px] h-[50px] mt-[20px]"/>
        </div>
    </div>

        <div className="flex gap-[20px] mt-[50px] justify-around">
    {data.map((item,index)=>{
        return <Card key={index} img={item.img} title={item.title} price={item.price} star={item.star}/>
    })}
    </div>
     
     <div className="flex justify-center mt-[70px]">
    <Button child={<h1 className="text-[18px] mt-[10px] ml-[10px] ">View All Products</h1>}/>
     </div>



        <div className="flex gap-[20px] mt-[80px] ml-[80px]">
        <div className="w-[20px] h-[50px] bg-[red]">
        </div>
        <div>
            <h1 className="mt-[15px] text-[22px] ">Categories</h1>
        </div>
    </div>

    <div className="flex gap-[20px] mt-[10px] ml-[80px]">
        <h1 className="text-[36px] mt-[30px]">
        Browse By Category
        </h1>
        <div className="flex gap-[20px] justify-end ml-[900px]">
            <FaRegArrowAltCircleLeft  className="w-[50px] h-[50px] mt-[20px]"/>
            <FaRegArrowAltCircleRight className="w-[50px] h-[50px] mt-[20px]"/>
        </div>
    </div>


<div className="flex mt-[60px] justify-around">

<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={phone} title="Cell Phones" className="w-[100px] h-[120px] rounded-[20px]" />
<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={comp} title="Computers" className="w-[100px] h-[120px] rounded-[20px]" />
<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={smart} title="Smart Home" className="w-[100px] h-[120px] rounded-[20px]" />
<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={phone} title="Cameras" className="w-[100px]  h-[120px] rounded-[20px]" />
<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={phone} title="Cell Phones" className="w-[100px] h-[120px] rounded-[20px]" />
<Card2 child={<h1 className="text-[18px] mt-[10px] ml-[10px]"></h1>} img={phone} title="Cell Phones" className="w-[100px] h-[120px] rounded-[20px]" />

</div>



   <div className="flex gap-[20px] mt-[160px] ml-[80px]">
        <div className="w-[20px] h-[50px] bg-[red]">
        </div>
        <div>
            <h1 className="mt-[15px] text-[22px] ">This Month</h1>
        </div>
    </div>

    <div className="flex gap-[20px] mt-[10px] ml-[80px]">
        <h1 className="text-[36px] mt-[30px]">
        Best Selling Products
        </h1>
        <div className="flex gap-[20px] justify-end ml-[800px] mt-[10px]">
            <Button child={<h1 className="text-[18px] mt-[10px] ml-[10px] ">View All</h1>}/>
        </div>
    </div>
       <div className="flex gap-[20px] mt-[50px] justify-around">
    {data1.map((item,index)=>{
        return <Card key={index} img={item.img} title={item.title} price={item.price} star={item.star}/>
    })}
    </div>


    <section className="bg-black text-white flex items-center justify-between px-6 md:px-16 py-16 flex-col md:flex-row m-[100px]">
      <div className="flex-1">

        <p className="text-green-400 font-semibold mb-4">
          Categories
        </p>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
          Enhance Your <br />
          Music Experience
        </h1>

      
        <div className="flex gap-4 mb-8">

          <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center">
            <span className="font-bold">23</span>
            <span className="text-xs">Hours</span>
          </div>

          <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center">
            <span className="font-bold">05</span>
            <span className="text-xs">Days</span>
          </div>

          <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center">
            <span className="font-bold">59</span>
            <span className="text-xs">Minutes</span>
          </div>

          <div className="bg-white text-black rounded-full w-16 h-16 flex flex-col items-center justify-center">
            <span className="font-bold">35</span>
            <span className="text-xs">Seconds</span>
          </div>

        </div>

        <button className="bg-green-400 hover:bg-green-500 text-black px-6 py-3 rounded font-semibold">
          Buy Now!
        </button>
      </div>

    
      <div className="flex-1 flex justify-center mt-10 md:mt-0">
        <img
          src={fr669}
          alt="speaker"
          className="w-[400px] md:w-[500px] object-contain"
        />
      </div>

    </section>





  


    
    </>
}







let data = [
    {
        img: img1,  
        title: "HAVIT HV-G92 Gamepad",
        price: "$120",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        img: img2,  
        title: "AK-900 Wired Keyboard",
        price: "$960",
        star: "⭐⭐⭐⭐⭐"
    },{
        img: img3,  
        title: "IPS LCD Gaming Monitor",
        price: "$370",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        img: img4,  
        title: "S-Series Comfort Chair ",
        price: "$375",
        star: "⭐⭐⭐⭐⭐"
    }
];  



let data1 = [
    {
        img: rf65,  
        title: "The north coat",
        price: "$120",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        img: rf656,  
        title: "Gucci duffle bag",
        price: "$960",
        star: "⭐⭐⭐⭐⭐"
    },{
        img: rf657,  
        title: "RGB liquid CPU Cooler",
        price: "$370",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        img: rf658,  
        title: "Small BookSelf",
        price: "$375",
        star: "⭐⭐⭐⭐⭐"
    }
];