import "./App.css";
import ProductForm from "./components/products/ProductForms";
import ProductList from "./components/products/ProductList";
import { ProductPrivider } from "./context/ProductProvider";
import { ProductSummary } from "./components/products/ProductSummary";
import { useCounter } from "./hooks/useCouter";
import { UserForm } from "./components/users/UserForm";
import { UserList } from "./components/users/UserList";
import { UserProvider } from "./context/UserProvider";
// import { ClaseUseEffect } from "./components/examples/ClaseUseEffect";

function App() {
  const [count, increment] = useCounter();

  return (
    <>
      <ProductPrivider>
        <UserProvider>
          <section className="app__users">
            <h2 className="app__title app__users-title">Usuarios</h2>
            <UserForm />
            <UserList />
          </section>
        </UserProvider>
        <main className="app">
          <h1 className="app__title">Inventario de productos</h1>

          <section className="app__section">
            <ProductSummary />
          </section>

          <section className="app__section">
            <ProductForm />
          </section>

          <section className="app__section">
            <ProductList isEdit={true} />
          </section>

          <section className="app__counter card">
            <h3 className="app__counter-title">count: {count}</h3>
            <button className="btn btn--secundario" onClick={increment}>
              Increment
            </button>
          </section>

          <h2 className="app__subtitle">
            ======Lista de productos para el usuario=====
          </h2>
          <section className="app__section">
            <ProductList isEdit={false} />
          </section>
        </main>
      </ProductPrivider>
    </>
  );
}

export default App;
