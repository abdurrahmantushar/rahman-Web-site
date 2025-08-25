function SingUp(){
    return(
        <div>
          <div className="flex items-center m-10 ">
            <div className=" bg-indigo-600 m-5 w-5 h-20 rounded ">
              <p className="ml-9 text-6xl whitespace-nowrap items-center text-weight:700 font-mono "> Let's Explore The World </p>
            </div>

          </div>

          <div className="m-15">
            <label className="text-[25px] font-mono"> Full Name: </label>
            <input
              className=" border-2 rounded-lg hover:outline-3 hover:outline-blue-400 font-mono"
              style={{ width: '70%', height: '38px' }}
              placeholder='Enter Your Name'
            />
          </div>
          <div className="m-15">
            <label className="text-[25px] font-mono"> E-mail: </label>
            <input
              className=" border-2 rounded-lg hover:outline-3 hover:outline-blue-400 font-mono "
              style={{ width: '70%', height: '38px' }}
              placeholder='Enter Your E-mail Adress'
            />

          </div>

          <div className="m-16">
            <label className="text-[25px] font-mono"> Password: </label>
            <input
              className=" border-2 rounded-lg hover:outline-3 hover:outline-blue-400 font-mono"
              style={{ width: '70%', height: '38px' }}
              placeholder='Enter Your Password'
            />

          </div>
          <button className="border-2 m-15 p-5 w-55 rounded-lg bg-indigo-600 text-2xl
       hover:bg-green-950 hover:text-black text-white font-mono "
          > Register Now
          </button>

        </div>
    );
}
export default SingUp;