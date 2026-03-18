import { useEffect, useState } from "react";
import API from "../../services/api";

function Designations() {

    const [designations, setDesignations] = useState([]);

    useEffect(() => {
        API.get("designations/")
            .then(res => setDesignations(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className="container mt-4">

            <h3>Designations</h3>

            <table className="table table-bordered mt-3">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                    </tr>
                </thead>

                <tbody>
                    {designations.map(des => (
                        <tr key={des.id}>
                            <td>{des.id}</td>
                            <td>{des.title}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    );
}

export default Designations;