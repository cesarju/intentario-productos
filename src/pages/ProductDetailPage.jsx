import { useContext } from "react";
import { useNavigate, useParams } from "react-router";
import { ProductContext } from "../context/ProductContext";

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { productos } = useContext(ProductContext);

  const product = productos.find((p) => p.id === id);

  return (
    <div>
      <h1>Detalle del producto</h1>
      <h2>Nombre: {product.nombre}</h2>
      <p>Cantidad: {product.cantidad}</p>
      <p>Precio: ${product.precio}</p>
      <button onClick={() => navigate(-1)}>Volver</button>
    </div>
  );
};
