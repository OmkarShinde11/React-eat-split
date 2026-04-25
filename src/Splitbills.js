import { useState } from "react"
import Button from "./Button"
function SplitBills({selectedUser,afterSplit}){
    const [bill,setBill]=useState("");
    const [expense,setExpense]=useState("");
    const [user,setUser]=useState("you")
    let friendExpense="";
    if(bill!=="" && expense!=="")friendExpense=bill-expense;

    function splitBill(e){
        e.preventDefault();
        let split=user===selectedUser.name ? -expense : friendExpense;
        console.log(split);
        afterSplit(split);
    }

    return (
      selectedUser && (
        <form className='form-split-bill'>
        <h2>Split a bill with {selectedUser.name}</h2>
  
        <label>💰 Bill Value</label>
        <input type="text" value={bill} onChange={(e)=>setBill(Number(e.target.value))}/>
  
        <label>🧍‍♂️Your Expense</label>
        <input type="text" value={expense} onChange={(e)=>setExpense(Number(e.target.value))}/>
  
        <label>👫{selectedUser.name} Expense</label>
        <input type="text" value={friendExpense} disabled/>
  
        <label>🤑Who is paying the bill</label>
        <select value={user} onChange={(e)=>setUser(e.target.value)}>
          <option value="you">You</option>
          <option value={selectedUser.name}>{selectedUser.name}</option>
        </select>
  
        <Button handler={splitBill}>Split</Button>
      </form>
      ) 
    )
  }

  export default SplitBills