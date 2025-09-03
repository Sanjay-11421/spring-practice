import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NewUser = () => {
  const [name, setName] = useState<string>();
  const [email, setEmail] = useState<string>();
  const navigate = useNavigate();

  const addNewUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    await axios
      .post("http://localhost:8080/user", {
        name,
        email,
      })
      .then(() => navigate("/"))
      .catch((err) => console.error(err));
  };
  return (
    <div className="bg-gradient-to-b from-[#3F1D38] to-[#2C5364] min-h-[100vh] text-white flex justify-center items-center">
      <div className="bg-black/30 p-20 rounded-2xl overflow-y-auto max-h-[90vh] flex justify-center flex-col shadow-2xl shadow-cyan-700">
        <h1 className="font-bold tracking-wide text-center text-4xl mb-10">
          <span className="bg-gradient-to-r from-fuchsia-900 to-cyan-700 bg-clip-text text-transparent">
            Create User
          </span>
        </h1>

        <form onSubmit={addNewUser} className="flex flex-col space-y-3">
          <label className="font-bold tracking-wide text-lg text-fuchsia-400/60">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter name"
            className="border shadow-lg shadow-cyan-700 font-light text-lg border-white/20 px-3 py-2 rounded-lg focus:outline-0"
            required
          />
          <label className="font-bold mt-6 tracking-wide text-lg text-fuchsia-400/60">
            Email
          </label>
          <input
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="border shadow-lg shadow-cyan-700 font-light text-lg border-white/20 px-3 py-2 rounded-lg focus:outline-0"
            type="email"
          />

          <button
            type="submit"
            className="mt-10 cursor-pointer text-lg bg-fuchsia-900/50 hover:bg-fuchsia-950/50 transition duration-500 p-2 rounded-lg font-extrabold shadow-lg shadow-cyan-700"
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default NewUser;
