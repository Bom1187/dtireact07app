import React from "react";
import DTIHeader from "../components/DTIHeader";
import { useState, useEffect } from "react";

export default function DTIpage01() {
  //สร้าง state เพื่อจัดการข้อมูลใน component
  const [money, setMoney] = useState("");
  const [people, setPeople] = useState("");
  const [moneyShare, setMoneyShare] = useState("0.00");

  const calMoneyShare = () => {
    //คำนวณพร้อมกำหนมดค่าให้กับ moneyShare
    if (money == "" || people == "") {
      setMoneyShare("0.00");
      return;
    }
    let moneyInput = parseFloat(money);
    let peopleInput = parseInt(people);
    let result = moneyInput / peopleInput;
    setMoneyShare(result.toLocaleString('th-TH',{
        maximumFractionDigits: 2,
        mimimumFractionDigits: 2
    }
    ));
  };

  useEffect(() => {
    //จะทำงานเมื่อ component ซักตัวทำงานกับทุกครั้งที่ค่าตัวแปรอยู่ใน [] มีการเปลี่ยนแปลง
    calMoneyShare();
  }, [money, people]);

  const handleInputPeople = (e) => {
    setPeople(e.target.value);
  };
  const handleMoneyShareClick = () => {
    if (money == "" || people == "" || people == "0") {
      alert("กรุณาตรวจาอบการป้อนข้อมูลจำนวนเงินและจำนวนคน");
      return;
    }
    if (people <= 0) {
      alert("จำนวนคนต้องมากกว่า 0");
      return;
    }
    calMoneyShare();
  };

  return (
    <div>
      <DTIHeader title="DTI PAGE A" detail="Hello... ^_^" />
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        Money Share V1.0
      </div>

      <div className="mt-10 w-8/16 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col ">
        <label>ป้อนเงิน (บาท)</label>
        <input
          value={money}
          placeholder="0.00"
          onChange={(e) => setMoney(e.target.value)}
          type="number"
          className="border border-gray-400 p-2 mt-2 mb-5"
        />
        <label>ป้อนคน (คน)</label>
        <input
          value={people}
          placeholder="0"
          onChange={handleInputPeople}
          type="number"
          className="border border-gray-400 p-2 mt-2 mb-5"
        />

        <button
          onClick={handleMoneyShareClick}
          className="bg-blue-500 text-white hover:bg-blue-700 font-bold py-2 px-4 rounded-lg transition duration-300"
        >
          คำนวณ
        </button>

        <div className="text-center mt-5">
          หารกันคนละ
          <span className="mx-5 text-2xl text-red-600 font-bold">
            {moneyShare}
          </span>
          บาท
        </div>
      </div>
    </div>
  );
}
