import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

type User = {
  id: number;
  name: string;
  email: string;
};

const OneUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const param = useParams();
  const id = param.id;
  const navigate = useNavigate();

  const deleteUser = async () => {
    await axios
      .delete(`http://localhost:8080/user/${id}`)
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    axios
      .get(`http://localhost:8080/user/${id}`)
      .then((res) => setUser(res.data));
  }, []);
  return (
    <div className="bg-gradient-to-b from-[#3F1D38] to-[#2C5364] min-h-[100vh] text-white flex justify-center items-center">
      <div className="bg-black/30 p-20 rounded-2xl overflow-y-auto max-h-[90vh] flex justify-center flex-col shadow-2xl shadow-cyan-700">
        {user ? (
          <div className="flex justify-center items-center flex-col">
            <h1 className="font-bold tracking-wide text-center text-4xl">
              {user.name}
            </h1>
            <h2 className="mt-3 font-extrabold tracking-widest text-lg">
              {user.email}
            </h2>
            <button
              onClick={deleteUser}
              className="bg-red-600 cursor-pointer hover:scale-110  mt-6 w-[50%] px-3 py-2 rounded-lg font-extrabold tracking-widest text-lg drop-shadow-2xl drop-shadow-red-600"
            >
              Delete
            </button>
          </div>
        ) : (
          <div>
            <h1 className="font-bold tracking-wide text-center text-4xl">
              User Not Found
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default OneUser;
