function Navbar(){
return(
          <div className="bg-indigo-700 p-10 text-white">
        <ul className='flex justify-end'>
          <li className="flex font-mono text-[25px] pr-15 hover:underline"><a className="p-2"> Home</a></li>
          <li className="flex font-mono text-[25px] pr-15  hover:underline"><a className="p-2"> Docs</a></li>
          <li className="flex font-mono text-[25px] pr-15 hover:underline"><a className="p-2"> Blog</a></li>
          <li className="flex font-mono text-[25px]  hover:underline"><a className="p-2"> About</a></li>
        </ul>

      </div>
);
}
export default Navbar;