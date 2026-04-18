
import Input from '@mui/material/Input';
import fasr from "../../assets/image/Group 1116606595 (1).png"
import { FaShoppingCart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { IoPersonAddSharp } from "react-icons/io5";

export default  function Header(){
    return <>
    <div className='flex justify-around mt-[10px]'>
    <div>
    <img src={fasr} alt="" />
    </div>
    <div className="flex gap-[50px]">
        <h1 className="text-[18px] mt-[10px]">Home</h1>
        <h1 className="text-[18px] mt-[10px]">Contact</h1>
        <h1 className="text-[18px] mt-[10px]">About</h1>
        <h1 className="text-[18px] mt-[10px]">Sing Up</h1>
    </div>
    <div className='flex justify-around gap-[40px] '>
        <Input placeholder="Search..." inputProps={{ 'aria-label': 'Description' }} /> 
        <FaShoppingCart className="text-[25px] mt-[10px]"/>  
        <FaRegHeart className="text-[25px] mt-[10px]"/>
        <IoPersonAddSharp className="text-[25px] mt-[10px]"/>
    </div>
    </div>
     
    </>
}