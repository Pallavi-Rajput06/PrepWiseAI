import Sidebar from "./Sidebar";

const AppLayout = ({ children }) => {

  return (

    <div className="min-h-screen bg-black text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className=" p-10">

        {children}

      </div>
    </div>
  );
};

export default AppLayout;