import React, { useState, type ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom';

export default function Students() {
    const [name, setName] = useState("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }
    const [searchParams, setSearchParams] = useSearchParams()

    function handleSubmit() {
        setSearchParams({
            name: name,
            age: "18"
        });
    }
    return (
        <div>
            <p>sinh viên</p>
            <input type="text" placeholder='nhập tên sinh viên' onChange={handleChange} />
            <button onClick={handleSubmit}>Tìm kiếm</button>
            <p>giá trị vừa tìm kiếm: {searchParams.get("name")}</p>
        </div>
    )
}
