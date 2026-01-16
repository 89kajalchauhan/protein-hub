import products from "../Data/products";   
import styles from "./Product.module.css";

const Product = () => {
  return (
    <div className={styles.page}>
      <h1>All supplements</h1>

      <div className={styles.grid}>
        {products.map((item) => (
          <div key={item.id} className={styles.card}>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button>View details</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
