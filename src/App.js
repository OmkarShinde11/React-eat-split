import { useState } from 'react';
import './App.css';
import Button from './Button';
import Form from './Form';
import UserList from './userList';
import SplitBills from './Splitbills';

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

function App() {
  const [users,setUsers]=useState(initialFriends);
  const [isOpen,setIsOpen]=useState(false);
  const [selectedUser,setSelectedUser]=useState(false);

  function formDisplayStatus(){
    setIsOpen((isOpen)=>isOpen=!isOpen)
  }

  function addUsers(newUser){
    console.log("test");
    setUsers((user)=>[...user,newUser]);
    formDisplayStatus();
  }

  function selectUser(value){
    setSelectedUser(value);
  }

  function afterSplit(value){
    setUsers((usersData)=>(
      usersData.map((user)=>(selectedUser.id===user.id ? {...user,balance:value}:user))
    ));
    setSelectedUser(false);
  }

  return (
    <div className="app">
      <div className='sidebar'>
        <UserList users={users} selectUser={selectUser} selectedUser={selectedUser}/>
        <Form  addData={addUsers} isOpen={isOpen}/>
        {isOpen ? <Button handler={formDisplayStatus}>Close</Button> :<Button handler={formDisplayStatus}>Add Friend</Button>}
      </div>
      <SplitBills key={selectedUser.id} selectedUser={selectedUser} afterSplit={afterSplit}/>
    </div>
  );
};


export default App;
