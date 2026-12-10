import "./App.css";
import ProductForm from "./components/products/ProductForms";
import ProductList from "./components/products/ProductList";
import { ProductPrivider } from "./context/ProductProvider";
import { ProductSummary } from "./components/products/ProductSummary";
import { useCounter } from "./hooks/useCouter";
import { UserForm } from "./components/users/UserForm";
import { UserList } from "./components/users/UserList";
import { UserProvider } from "./context/UserProvider";
import { Route, Routes } from "react-router";
import { NavBar } from "./components/NavBar";
import { ProductDetailPage } from "./pages/ProductDetailPage";
// import { ClaseUseEffect } from "./components/examples/ClaseUseEffect";

function App() {
  const [count, increment] = useCounter();

  return (
    <>
      <ProductPrivider>
        <NavBar />
        <Routes>
          <Route
            path="/users"
            element={
              <UserProvider>
                <section className="app__users">
                  <h2 className="app__title app__users-title">Usuarios</h2>
                  <UserForm />
                  <UserList />
                </section>
              </UserProvider>
            }
          />
          <Route
            path="/inventario"
            element={
              <div>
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
              </div>
            }
          />
          <Route
            path="tienda"
            element={
              <main className="app">
                <h2 className="app__subtitle">
                  ======Lista de productos para el usuario=====
                </h2>
                <section className="app__section">
                  <ProductList isEdit={false} />
                </section>
              </main>
            }
          />
          <Route path={"/inventario/:id"} element={<ProductDetailPage />} />
          <Route path="*" element={<h1>404 - Not Found</h1>} />
        </Routes>
      </ProductPrivider>
    </>
  );
}

export default App;
