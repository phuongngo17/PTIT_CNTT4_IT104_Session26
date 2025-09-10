import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
type Product = {
    id: number,
    name: string,
    price: number,
    image: string,
};
export default function ListProduct() {
    const navigate = useNavigate();
    const location = useLocation();
    const [product, setProducts] = useState<Product[]>([]);
    const [search, setSearch] = useState("");
    useEffect(() => {
        const listproduct = [
            {
                id: 1,
                name: "Điện thoại iphone 15 Pro",
                price: 30000000,
                image: "https://i5.walmartimages.com/seo/Restored-Apple-iPhone-15-Pro-Max-512GB-Unlocked-Blue-Titanium-MU6E3LL-A-Excellent-Condition_dd2d42c6-cc25-4bee-81ef-7847120498d5.663475b807d168a41e9082d258d9c7ce.jpeg?odnHeight=640&odnWidth=640&odnBg=FFFFFF"
            },
            {
                id: 2,
                name: "Điện thoại OPPO Reno11 5G",
                price: 10600000,
                image: "https://tse4.mm.bing.net/th/id/OIP.2hZoOZF9peObY02IB2k9WQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
            },
            {
                id: 3,
                name: "Điện thoại vivo Y17s",
                price: 3300000,
                image: "https://tse2.mm.bing.net/th/id/OIP.UnYaoyz3wiKpQvXGo1Ay7wHaHa?w=1200&h=1200&rs=1&pid=ImgDetMain&o=7&rm=3"
            },
            {
                id: 4,
                name: "Điện thoại Nokia 8210 4G",
                price: 3300000,
                image: "https://images.ctfassets.net/wcfotm6rrl7u/7DQWvHTHH68yS4O9uWJcwU/95faa6ebb2aee795baf138595488cc16/nokia-8210_4G-sand-front_back-int.png?h=1000&fm=png&fl=png8"
            }
        ];
        localStorage.setItem("product", JSON.stringify(listproduct));
        setProducts(listproduct);

    }, []);
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const keyword = params.get("name") || "";
        setSearch(keyword);
        const allproducts = JSON.parse(localStorage.getItem("product") ||"[]");
        if (keyword) {
            setProducts(allproducts.filter((item:Product) => item.name.toLowerCase().includes(keyword.toLowerCase())));
        } else {
            setProducts(allproducts);
        }
    }, [location.search]);
    const handleSearch = () => {
        navigate(`/list-product?name=${search}`);
    };
    const handleViewDetail = (id:number) => {
        navigate(`/product/${id}`);
    };
    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h2>List product</h2>

            {/* Ô tìm kiếm */}
            <div style={{ marginBottom: "20px" }}>
                <input
                    type="text"
                    placeholder="Tìm kiếm theo tên"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ padding: "5px", width: "200px" }}
                />
                <button onClick={handleSearch} style={{ marginLeft: "5px", padding: "5px" }}>
                    Tìm kiếm
                </button>
            </div>

            {/* Danh sách sản phẩm */}
            <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
                {product.length > 0 ? (
                    product.map((item) => (
                        <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px", borderRadius: "8px" }}>
                            <img src={item.image} alt={item.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
                            <h4>{item.name}</h4>
                            <p>{item.price.toLocaleString("vi-VN")} VND</p>
                            <button onClick={() => handleViewDetail(item.id)}>Xem chi tiết</button>
                        </div>
                    ))
                ) : (
                    <p>Không tìm thấy sản phẩm</p>
                )}
            </div>
        </div>
    )
}
