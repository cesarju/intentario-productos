export const ROLES = {
  admin: "Administrador",
  bodeguero: "Bodeguero",
  vendedor: "Vendedor",
};

export const LISTA_DE_USUARIOS = [
  { id: 1, nombre: "Ana Pérez", correo: "ana@correo.com", rol: "admin" },
  { id: 2, nombre: "Luis Gómez", correo: "luis@correo.com", rol: "bodeguero" },
];

export const userReducer = (state, action) => {
  switch (action.type) {
    case "AGREGAR_USUARIO":
      return [...state, action.payload];
    case "ELIMINAR_USUARIO":
      return state.filter((user) => user.id !== action.payload);
    default:
      return state;
  }
};
