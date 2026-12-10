import { useContext } from "react";
import { ProductContext } from "../../context/ProductContext";
import "./ProductItem.css";
import { useCounter } from "../../hooks/useCouter";
import { Link } from "react-router";

const ProductItem = ({ product, isEdit }) => {
  const [count, increment, decrement] = useCounter(1);

  const { handleDeleteItem } = useContext(ProductContext);

  return (
    <div className="product-item card">
      <h2 className="product-item__title">{product.nombre}</h2>
      <p className="product-item__price">precio: ${product.precio}</p>

      {isEdit ? (
        <p className="product-item__stock badge--exito">
          cantidad: {product.cantidad}
        </p>
      ) : (
        <div className="product-item__stepper">
          <button
            className="btn btn--secundario product-item__stepper-btn"
            onClick={decrement}
          >
            -
          </button>
          <p className="product-item__quantity">Cantidad {count}</p>
          <button
            className="btn btn--secundario product-item__stepper-btn"
            onClick={increment}
          >
            +
          </button>
        </div>
      )}

      <Link to={`/inventario/${product.id}`}>Ver detalle</Link>

      {isEdit ? (
        <button
          className="btn btn--peligro product-item__action"
          onClick={() => handleDeleteItem(product.id)}
        >
          Eliminar
        </button>
      ) : (
        <button className="btn btn--acento product-item__action">
          Comprar
        </button>
      )}
    </div>
  );
};

export default ProductItem;
