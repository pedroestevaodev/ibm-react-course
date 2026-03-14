import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { decProduct, incProduct, removeItem } from '../CartSlice';

const CartItem = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart);

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const checkout = () => {
    window.alert('Coming Soon!');
  };

  return (
    <section className="container">
      <h1 className="page-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="empty-state">No items in your cart yet.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => {
            const itemTotal = item.price * item.quantity;
            return (
              <article key={item.id} className="cart-card">
                <img src={item.image} alt={item.name} className="cart-thumb" />
                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Unit Price: ${item.price.toFixed(2)}</p>
                  <p>Total: ${itemTotal.toFixed(2)}</p>
                </div>
                <div className="qty-controls">
                  <button onClick={() => dispatch(incProduct(item.id))}>+</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch(decProduct(item.id))}>-</button>
                </div>
                <button className="danger-btn" onClick={() => dispatch(removeItem(item.id))}>
                  Delete
                </button>
              </article>
            );
          })}
        </div>
      )}

      <div className="cart-footer">
        <Link to="/plants" className="secondary-btn">
          Continue Shopping
        </Link>
        <p className="total-amount">Cart Total: ${totalAmount.toFixed(2)}</p>
        <button className="primary-btn" onClick={checkout}>
          Checkout
        </button>
      </div>
    </section>
  );
};

export default CartItem;
