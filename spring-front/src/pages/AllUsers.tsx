import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
};

const AllUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[] | null>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);
  return (
    <div className="bg-gradient-to-b from-[#3F1D38] to-[#2C5364] min-h-[100vh] text-white flex justify-center items-center">
      <div className="bg-black/30 p-20 rounded-2xl overflow-y-auto max-h-[90vh] flex justify-center flex-col shadow-2xl shadow-cyan-700">
        <h1 className="font-bold tracking-wide text-center text-4xl mb-10">
          <span className="bg-gradient-to-r from-fuchsia-900 to-cyan-700 bg-clip-text text-center text-transparent">
            All Users
          </span>
        </h1>
        {users &&
          users.map((user) => (
            <div
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              className="bg-white/20 cursor-pointer hover:scale-105 transition flex justify-center items-center p-2 m-2 rounded-lg shadow-lg shadow-cyan-700"
            >
              <h1 className="p-1 font-bold tracking-widest text-shadow-2xs text-shadow-cyan-300">
                {user.name}
              </h1>
            </div>
          ))}
        <button
          onClick={() => navigate("/newuser")}
          className="mt-10 cursor-pointer text-lg bg-fuchsia-900/50 hover:bg-fuchsia-950/50 transition duration-500 p-2 rounded-lg font-extrabold shadow-lg shadow-cyan-700"
        >
          Create User
        </button>
      </div>
    </div>
  );
};

export default AllUsers;
