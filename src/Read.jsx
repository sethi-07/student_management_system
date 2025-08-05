import axios from 'axios'
import React, {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';

const Read = () => {
    const [getData, setGetData] = useState({});
    const {id} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:3000/student/${id}`)
            .then((response) => {
                console.log(response.data);
                setGetData(response.data);
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            })
    }, [id])

    return (
        <div style={{ background: "#000", minHeight: "100vh", color: "#fff", paddingTop: "40px" }}>
            <h1 style={{ textAlign: "center", marginBottom: "32px" }}>Student Details</h1>
            <div style={{ width: "100%", maxWidth: "100vw", padding: "0 32px" }}>
                <table className='table table-bordered' style={{ width: "100%", background: "#000", color: "#fff", border: "2px solid #fff", fontSize: "1.2rem" }}>
                    <tbody>
                        <tr>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff", width: "20%" }}>ID</th>
                            <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{getData?.id}</td>
                        </tr>
                        <tr>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Name</th>
                            <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{getData?.name}</td>
                        </tr>
                        <tr>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Username</th>
                            <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{getData?.username}</td>
                        </tr>
                        <tr>
                            <th style={{ background: "#222", color: "#fff", border: "2px solid #fff" }}>Email</th>
                            <td style={{ background: "#111", color: "#fff", border: "2px solid #fff" }}>{getData?.email}</td>
                        </tr>
                    </tbody>
                </table>
                <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "24px" }}>
                    <Link to={`/update/${getData.id}`}><button className='btn btn-warning'>Update</button></Link>
                    <Link to={'/'}><button className='btn btn-primary'>Back to Home</button></Link>
                </div>
            </div>
        </div>
    )
}
export default Read;
