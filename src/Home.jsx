import React, {use, useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [getData, setGetData] = useState([]);

    const dataFetch = () => {
        axios.get("http://localhost:3000/student")
            .then((response) => {
                console.log(response.data);
                setGetData(response.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            axios.delete(`http://localhost:3000/student/${id}`)
                .then(() => dataFetch())
                .catch((error) => console.error("Error deleting student:", error));
        }
    };

    useEffect(() => {
        dataFetch();
    }, []);

    return (
        <div style={{ background: "#000", minHeight: "100vh", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", paddingTop: "40px", width: "100%" }}>
            <h1 style={{ textAlign: "center", marginBottom: "32px" }}>Student Management System</h1>
            <Link to={'/create'}>
                <button style={{ marginBottom: "15px" }} className='btn btn-success'>Create</button>
            </Link>
            <div style={{ width: "95%", maxWidth: "1200px", margin: "0 auto" }}>
                <table className='table table-hover table-dark' style={{ background: "#000", color: "#fff", border: "2px solid #fff", textAlign: "center" }}>
                    <thead>
                        <tr>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>ID</th>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Name</th>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Username</th>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Email</th>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff", width: "220px" }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getData.map((item, index) => (
                            <tr key={index}>
                                <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{item.id}</td>
                                <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{item.name}</td>
                                <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{item.username}</td>
                                <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{item.email}</td>
                                <td style={{ background: "#111", color: "#fff", border: "2px solid #fff", minWidth: "220px" }}>
                                    <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                                        <Link to={`/read/${item.id}`}><button className='btn btn-outline-primary'>Read</button></Link>
                                        <Link to={`/update/${item.id}`}><button className='btn btn-outline-warning'>Update</button></Link>
                                        <button className="btn btn-outline-danger" onClick={() => handleDelete(item.id)}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default Home;