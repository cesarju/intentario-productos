import { useReducer } from "react";
import { UserContext } from "./UserContext";
import { LISTA_DE_USUARIOS, userReducer } from "./userReducer";

export const UserProvider = ({ children }) => {
  const [usuarios, dispatch] = useReducer(userReducer, LISTA_DE_USUARIOS);

  const handleAddUser = (user) => {
    dispatch({ type: "AGREGAR_USUARIO", payload: user });
  };

  const handleDeleteUser = (userId) => {
    dispatch({ type: "ELIMINAR_USUARIO", payload: userId });
  };

  return (
    <UserContext.Provider value={{ usuarios, handleAddUser, handleDeleteUser }}>
      {children}
    </UserContext.Provider>
  );
};
