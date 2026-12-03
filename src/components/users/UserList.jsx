import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { UserItem } from "./UserItem";
import "./UserList.css";

export const UserList = () => {
  const { usuarios } = useContext(UserContext);

  if (usuarios.length === 0) {
    return <p className="user-list__empty">No hay usuarios registrados</p>;
  }

  return (
    <div className="user-list">
      {usuarios.map((user) => (
        <UserItem key={user.id} user={user} />
      ))}
    </div>
  );
};
