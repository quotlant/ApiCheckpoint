import { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUSer, setListOfUSer] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setListOfUSer(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        User List
      </h1>
      {listOfUSer.length === 0 ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : (
        <ul className="space-y-4">
          {listOfUSer.map((user) => (
            <li
              key={user.id}
              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md hover:-translate-y-1 transition-transform duration-200"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {user.name}
              </h2>
              <p className="text-gray-600">
                <strong>Email:</strong> {user.email}
              </p>
              <p className="text-gray-600">
                <strong>Phone:</strong> {user.phone}
              </p>
              <p className="text-gray-600">
                <strong>Company:</strong> {user.company.name}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UserList;
