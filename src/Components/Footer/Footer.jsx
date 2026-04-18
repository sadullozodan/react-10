
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";


export default function Footer(){
    return <>
    <footer className="bg-black text-white pt-10 pb-5 px-6 md:px-16 mt-[110px]">
      
   
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 border-b border-gray-700 pb-10">

     
        <div>
          <h2 className="text-2xl font-bold mb-4">Exclusive</h2>
          <h3 className="text-lg mb-2">Subscribe</h3>
          <p className="text-sm text-gray-400 mb-4">
            Get 10% off your first order
          </p>

          <div className="flex items-center border border-gray-500 rounded px-3 py-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent outline-none flex-1 text-sm"
            />
            <button className="text-white">➤</button>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>
          <p className="text-sm text-gray-400 leading-6">
            111 Bijoy sarani, Dhaka, <br />
            DH 1515, Bangladesh.
          </p>
          <p className="text-sm text-gray-400 mt-2">
            exclusive@gmail.com
          </p>
          <p className="text-sm text-gray-400">
            +88015-88888-9999
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Account</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>My Account</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Link</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>

       
          <div className="flex gap-4 mt-4 text-lg">
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
            <FaLinkedinIn />
          </div>
        </div>
      </div>
      <div className="text-center text-gray-600 text-sm mt-5">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>

    
    </>
}