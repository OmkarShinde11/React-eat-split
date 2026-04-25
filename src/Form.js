import { useState } from "react";
import Button from "./Button";
function Form({addData,isOpen}){
    const [name,setName]=useState("");
    const [url,setUrl]=useState("");
    function submitForm(e){
      e.preventDefault()
      const newUser={
        id:new Date(),
        name,
        image:url,
        balance:0
      };
      addData(newUser);
  
      setName("");
      setUrl("");
    }
    return (
      isOpen && (
        <form className='form-add-friend' onSubmit={submitForm}>
            <label>👫Friend Name</label>
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
      
            <label>🌄Image URL</label>
            <input type="text" value={url} onChange={(e)=>setUrl(e.target.value)}/>
      
            <Button>Add</Button>
        </form>
      )
    )
}

export default Form;