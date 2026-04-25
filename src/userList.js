import Users from "./user";
function UserList({users,selectUser,selectedUser}){

    return (
      <ul>{users.map((el)=><Users user={el} key={el.id} selectUser={selectUser} selectedUser={selectedUser}/>)}</ul>
    )
  }
export default UserList;