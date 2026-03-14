import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { addItem } from '../CartSlice';
import { products } from '../data/products';

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart);

  const groupedProducts = useMemo(() => {
    return products.reduce<Record<string, typeof products>>((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    }, {});
  }, []);

  return (
    <section className="container">
      <h1 className="page-title">Plant Collection</h1>
      {Object.entries(groupedProducts).map(([category, categoryProducts]) => (
        <div key={category} className="category-block">
          <h2 className="category-title">{category}</h2>
          <div className="products-grid">
            {categoryProducts.map((product) => {
              const alreadyAdded = cartItems.some((item) => item.id === product.id);

              return (
                <article key={product.id} className="product-card">
                  <img src={product.image} alt={product.name} className="product-thumb" />
                  <h3>{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <button
                    className="primary-btn"
                    disabled={alreadyAdded}
                    onClick={() => dispatch(addItem(product))}
                  >
                    {alreadyAdded ? 'Added' : 'Add to Cart'}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProductList;
