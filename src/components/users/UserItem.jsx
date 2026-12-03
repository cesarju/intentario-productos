import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { ROLES } from "../../context/userReducer";
import "./UserItem.css";

export const UserItem = ({ user }) => {
  const { handleDeleteUser } = useContext(UserContext);

  return (
    <div className="user-item card">
      <h3 className="user-item__name">{user.nombre}</h3>
      <p className="user-item__email">{user.correo}</p>
      <p className="user-item__role badge--info">Rol: {ROLES[user.rol]}</p>
      <button
        className="btn btn--peligro user-item__action"
        onClick={() => handleDeleteUser(user.id)}>Eliminar</button>
    </div>
  );
};
