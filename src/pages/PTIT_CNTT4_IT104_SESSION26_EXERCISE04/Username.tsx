import React, { useState, type ChangeEvent } from 'react'
import { useSearchParams } from 'react-router-dom';

export default function Username() {
    const [username, setUserName] = useState("");
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setUserName(e.target.value);
    }
    const [searchParams, setSearchParams] = useSearchParams()

    function handleSubmit ()  {
        setSearchParams({
            name: username
        })
    };
    return (
        <div>
            <p>Tên:</p>
            <input type="text" placeholder='nhập tên người dùng' onChange={handleChange} />
            <button onClick={handleSubmit}>tìm kiếm</button>
            <p>giá trị tên: {searchParams.get("name")}</p>
        </div>
    )
}
