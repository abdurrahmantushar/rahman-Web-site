import Navbar from "./Files/navbar";
import SingUp from "./Files/signup";
import RightPicture from "./Files/rightColumn";

function MainApp() {
  return (
    

    <div>
      <Navbar/>

      <div className="grid grid-cols-2 bg-indigo-200">
        <SingUp/>
        <RightPicture/>
      </div>
    </div>
    
  );
}


export default MainApp;
