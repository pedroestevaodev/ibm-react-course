import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

const Navbar = () => {
  const cartItems = useSelector((state: RootState) => state.cart);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/plants" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Plants
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active-link' : '')}>
            Cart ({totalItems})
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
