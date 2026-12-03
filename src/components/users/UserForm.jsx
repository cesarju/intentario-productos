import { useContext, useState } from "react";
import { UserContext } from "../../context/UserContext";
import { ROLES } from "../../context/userReducer";
import "./UserForm.css";

const initialValues = {
  nombre: "",
  correo: "",
  password: "",
  rol: "vendedor",
};

export const UserForm = () => {
  const [value, setValue] = useState(initialValues);
  const { handleAddUser } = useContext(UserContext);

  const handleChange = (e) => {
    const { name, value: inputValue } = e.target;
    setValue((prev) => ({ ...prev, [name]: inputValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // No guardamos la contraseña en la lista de usuarios
    handleAddUser({
      id: crypto.randomUUID(),
      nombre: value.nombre,
      correo: value.correo,
      rol: value.rol,
    });
    setValue(initialValues);
  };

  return (
    <form className="user-form card" onSubmit={handleSubmit}>
      <label className="user-form__field">
        Nombre
        <input
          className="input"
          type="text"
          value={value.nombre}
          onChange={handleChange}
          required
          name="nombre"
        />
      </label>
      {value.nombre.length < 3 ? (
        <p className="user-form__error">
          El nombre del usuario debe tener al menos 3 caracteres
        </p>
      ) : null}

      <label className="user-form__field">
        Correo
        <input
          className="input"
          type="email"
          name="correo"
          value={value.correo}
          onChange={handleChange}
          required
        />
      </label>

      <label className="user-form__field">
        Contraseña
        <input
          className="input"
          type="password"
          name="password"
          value={value.password}
          onChange={handleChange}
          required
        />
      </label>
      <label className="user-form__field">
        Rol
        <select
          className="input user-form__select"
          name="rol" value={value.rol} onChange={handleChange}>
          {Object.entries(ROLES).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <p className="user-form__hint">Rol seleccionado: {ROLES[value.rol]}</p>
      <button
        className="btn btn--acento user-form__submit"
        type="submit" disabled={value.nombre.length < 3}>
        Enviar Datos
      </button>
    </form>
  );
};
