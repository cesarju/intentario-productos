import { useContext, useRef } from "react";
import { ProductContext } from "../../context/ProductContext";
import { useInput } from "../../hooks/useInput";
import "./ProductForms.css";

const ProductForm = () => {
  const nombre = useInput("");
  const precio = useInput(0);
  const cantidad = useInput(0);

  const { handleAddProduct } = useContext(ProductContext);

  const inputRef = useRef(null);

  const totalPrductRef = useRef(0);

  // console.log({ id: crypto.randomUUID(), nombre, precio, cantidad });

  const handleAdd = () => {
    handleAddProduct({
      id: crypto.randomUUID(),
      nombre: nombre.value,
      precio: precio.value,
      cantidad: cantidad.value,
    });
    nombre.reset();
    precio.reset();
    cantidad.reset();

    totalPrductRef.current = totalPrductRef.current + 1;
    console.log(
      `Total de productos agregados en esta sesion: ${totalPrductRef.current}`,
    );

    inputRef.current.focus();
  };

  return (
    <div className="product-form card">
      <input
        className="input product-form__input"
        ref={inputRef}
        type="text"
        placeholder="Nombre del producto"
        value={nombre.value}
        onChange={nombre.handleChange}
      />
      <input
        className="input product-form__input"
        type="number"
        placeholder="Precio"
        value={precio.value}
        onChange={precio.handleChange}
      />
      <input
        className="input product-form__input"
        type="number"
        placeholder="Cantidad"
        value={cantidad.value}
        onChange={cantidad.handleChange}
      />
      <button
        className="btn btn--acento product-form__submit"
        onClick={handleAdd}
      >
        Agregar
      </button>
    </div>
  );
};

export default ProductForm;
