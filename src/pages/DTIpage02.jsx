import React from "react";
import DTIHeader from "../components/DTIHeader";
import { useState, useEffect } from "react";

export default function DTIpage02() {
  const [title, setTitle] = useState("");
  const [fullname, setFullname] = useState("");
  const [faculty, setFaculty] = useState("");
  const [showWelcome, setShowWelcome] = useState("");

  useEffect(() => {
    handleWelcomeClick();
  },[title,fullname,faculty]);
  

  const handleWelcomeClick = () => {
    if(title === "" || fullname === "" || faculty === "-"){
        alert("กรุณาป้อนข้อมูลให้ครบถ้วน");
        return;
    }
    setShowWelcome(`สวัสดีคุณ ${title}${fullname} คณะ${faculty}`);
  }

  return (

    <div>
      <DTIHeader title="DTI PAGE B" detail="Hey... ^o^" />
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        การจัดการ State กับ Form
      </div>
      <div className="mt-10 w-8/12 border-2 border-gray-400 mx-auto p-8 shadow-lg rounded-xl flex flex-col">
        <label>คำนำหน้า</label>
        <div className="flex gap-2 mt-2 mb-5">
          <input onChange={(e) => setTitle(e.target.value)}
          type="radio" name="dtiTitle" value="นาย " /> นาย
          <input onChange={(e) => setTitle(e.target.value)}
          type="radio" name="dtiTitle" value="นาง " /> นาง
          <input onChange={(e) => setTitle(e.target.value)}
          type="radio" name="dtiTitle" value="นางสาว " /> นางสาว
        </div>

        <label>ป้อนชื่อ</label>
        <input value={fullname} onChange={(e) => setFullname(e.target.value)}
          type="text" className="border border-gray-400 p-2 mt-2 mb-5 rounded"/>
        <label>คณะ</label>
        <select value={faculty} onChange={(e) => setFaculty(e.target.value)}
        className="border border-gray-400 p-2 mt-2 mb-5 rounded">
            <option value="-">กรุณาเลือกคณะ</option>
          <option value=" คิลปศาสตร์และวิทยาศาสตร์">
             คิลปศาสตร์และวิทยาศาสตร์
          </option>
          <option value=" บริหารทุรกิจ"> บริหารทุรกิจ</option>
          <option value=" วิสวกรรมศาสตร์"> วิสวกรรมศาสตร์</option>
          <option value=" นิติศาสคร์"> นิติศาสคร์</option>
        </select>
        <button onClick={handleWelcomeClick}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Welcome
        </button>
        <h1 className="text-center font-bold text-3xl text-red-500 mt-10">
            {showWelcome}
        </h1>
      </div>

    </div>
  );
}
