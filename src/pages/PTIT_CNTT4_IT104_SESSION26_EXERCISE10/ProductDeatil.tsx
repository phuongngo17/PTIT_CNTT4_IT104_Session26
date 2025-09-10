import React from 'react'
import { useParams } from 'react-router-dom'

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
};

export default function ProductDetail() {
    const { id } = useParams();

    const products: Product[] = JSON.parse(localStorage.getItem("product") || "[]");

    const product: Product | undefined = products.find(
        (item: Product) => item.id === Number(id)
    );

    if (!product) {
        return <h3>Không có sản phẩm nào</h3>;
    }

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>{product.name}</h2>
            <p>{product.price.toLocaleString("vi-VN")} VND</p>
            <img
                src={product.image}
                alt={product.name}
                style={{ width: "300px", borderRadius: "10px" }}
            />
        </div>
    );
}
