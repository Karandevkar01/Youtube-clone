import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import MainBox from "./Components/Mainbox";
import Style from "./CSS/App.module.css";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className={Style.layout}>
      <Navbar toggle={toggle} setToggle={setToggle} onSearch={setSearchQuery} />

      <div className={Style.mainLayout}>
        <Sidebar toggle={toggle} />
        <MainBox searchQuery={searchQuery} />
      </div>
    </div>
  );
};

export default App;