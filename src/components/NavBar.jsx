import { Link } from "react-router";

export const NavBar = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to="/tienda">Tienda</Link>
        </li>
        <li>
          <Link to="/inventario">Inventario</Link>
        </li>
        <li>
          <Link to="/users">Usuarios</Link>
        </li>
      </ul>
    </div>
  );
};
