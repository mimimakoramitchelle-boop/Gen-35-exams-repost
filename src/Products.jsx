function ProductCard({ name, price, inStock, onAdd }) {
  return (
    <div>
      {/* Step 1: the name (h3) and the price (p) */}
      {/* Step 2: In stock or Out of stock */}
      {/* Step 3: the Add button */}
    </div>
  );
}

function ProductList({ products, onAdd }) {
  // Step 5: if there are no products, show "No products"
  return (
    <ul>
      {/* Step 4: one li with a ProductCard for each product */}
    </ul>
  );
}

export { ProductCard, ProductList };
