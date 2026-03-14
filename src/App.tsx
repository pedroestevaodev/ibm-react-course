import { Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import GetStarted from './components/GetStarted';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';

function App() {
  return (
    <>
      <header className="app-header">
        <h2 className="brand">Paradise Nursery</h2>
        <Navbar />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<GetStarted />} />
          <Route path="/plants" element={<ProductList />} />
          <Route path="/cart" element={<CartItem />} />
          <Route path="/about" element={<AboutUs />} />
        </Routes>
      </main>

      <footer className="app-footer">&copy; Paradise Nursery. All rights reserved.</footer>
    </>
  );
}

export default App;
