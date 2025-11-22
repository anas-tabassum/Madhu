import React from "react";

export default function Products() {
 const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$49.99",
    img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "$89.99",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: "$39.99",
    img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop",
  },
  {
    id: 4,
    name: "DSLR Camera",
    price: "$499.99",
    img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=200&fit=crop",
  },
  {
    id: 5,
    name: "Gaming Mouse",
    price: "$19.99",
    img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop",
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: "$59.99",
    img: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=300&h=200&fit=crop",
  },
  {
    id: 7,
    name: "Laptop Stand",
    price: "$24.99",
    img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop",
  },
  {
    id: 8,
    name: "Portable Charger",
    price: "$29.99",
    img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=200&fit=crop",
  },
  {
    id: 9,
    name: "LED Monitor",
    price: "$129.99",
    img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop",
  },
  {
    id: 10,
    name: "Drone",
    price: "$199.99",
    img: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=300&h=200&fit=crop",
  },
];

  return (
    <>
      <style>
        {`
          .product-container {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 20px;
            padding: 20px;
          }

          .card {
            background: #fff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0,0,0,0.15);
            transition: transform 0.2s;
          }

          .card:hover {
            transform: scale(1.03);
          }

          .card img {
            width: 100%;
            height: 150px;
            object-fit: cover;
          }

          .card-body {
            padding: 12px;
          }

          .card-title {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 4px;
          }

          .card-price {
            font-size: 14px;
            color: #444;
          }
        `}
      </style>

      <div className="product-container">
        {products.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <div className="card-body">
              <p className="card-title">{item.name}</p>
              <p className="card-price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
