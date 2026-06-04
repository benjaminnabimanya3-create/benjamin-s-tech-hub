const Products = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const products = [
    {
      id: 1,
      name: "MacBook Pro M4",
      price: "$1,499",
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
      description:
        "Powerful laptop for developers, designers and business professionals."
    },
    {
      id: 2,
      name: "iPhone 16 Pro",
      price: "$999",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      description:
        "Premium smartphone with stunning camera and performance."
    },
    {
      id: 3,
      name: "Samsung Galaxy S25",
      price: "$899",
      image:
        "https://images.unsplash.com/photo-1580910051074-3eb694886505",
      description:
        "Android flagship with AI-powered features and excellent battery life."
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      price: "$349",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      description:
        "Industry-leading wireless noise-cancelling headphones."
    },
    {
      id: 5,
      name: "Apple Watch Ultra",
      price: "$799",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12",
      description:
        "Smartwatch built for fitness, adventure and productivity."
    },
    {
      id: 6,
      name: "iPad Pro",
      price: "$1,099",
      image:
        "https://images.unsplash.com/photo-1561154464-82e9adf32764",
      description:
        "Professional tablet perfect for drawing, studying and work."
    },
    {
      id: 7,
      name: "Gaming Keyboard",
      price: "$120",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae",
      description:
        "RGB mechanical keyboard designed for gamers and programmers."
    },
    {
      id: 8,
      name: "Gaming Mouse",
      price: "$70",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db",
      description:
        "High-precision gaming mouse with customizable buttons."
    },
    {
      id: 9,
      name: "4K Monitor",
      price: "$450",
      image:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
      description:
        "Ultra HD monitor for gaming, editing and productivity."
    },
    {
      id: 10,
      name: "PlayStation 5",
      price: "$499",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db",
      description:
        "Next-generation gaming console with incredible graphics."
    }
  ];

  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome {user?.firstName || "Guest"}</h1>

          <p>
            Discover the latest technology at Benjamin's Tech Hub.
          </p>

          <button>Explore Products</button>
        </div>
      </section>

      <h2 className="featured-title">
        Featured Technology Products
      </h2>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="card-content">
              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <h4>{product.price}</h4>

              <button>Add To Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;