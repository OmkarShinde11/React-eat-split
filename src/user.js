import Button from "./Button";
function Users({user,selectUser,selectedUser}){
    function onSelect(data){
        if(data.id===selectedUser.id) return selectUser(false);
        return selectUser(data);
    }
    const isSelected=selectedUser?.id===user.id;
    return (
      <li className={isSelected ? 'selected':''}>
        <img src={user.image} alt={user.name}/>
        <h3>{user.name}</h3>
  
        {user.balance < 0 && (
          <p className='red'>You owe {user.name} {Math.abs(user.balance)}</p>
        )}
  
        {user.balance > 0 && (
          <p className='green'>{user.name} owns you {Math.abs(user.balance)}</p>
        )}
  
        {user.balance === 0 && (
          <p>You and {user.name} are even</p>
        )}
  
        <Button handler={()=>onSelect(user)}>{isSelected ? 'Close':'Select'}</Button>
      </li>
    )
  }

export default Users;