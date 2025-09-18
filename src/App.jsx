import React, { useEffect, useState } from "react";
import axios from "axios";
import logo from "./assets/logo.svg";
import threeline from "./assets/ic_menu_48px.svg";
import img1 from "./assets/Rectangle 5.svg";
import img2 from "./assets/Rectangle 5 (1).svg";
import img3 from "./assets/baseline-bookmarks-24px.svg";

const App = () => {
  const api = "https://689c7b7758a27b18087e5b78.mockapi.io/Shoes";
  const [users, setUsers] = useState([]);
  const [editModal, setEditModal] = useState(false);
  const [inpName, setInpName] = useState("");
  const [inpStatus, setInpStatus] = useState("");
  const [inpImg, setInpImg] = useState("");
  const [editId, setEditId] = useState("");
  const [search, setSearch] = useState("");

  const get = async () => {
    try {
      const { data } = await axios.get(api);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleterUser = async (id) => {
    try {
      await axios.delete(`${api}/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  };

  const newuser = async () => {
    try {
      await axios.post(api, { name: inpName, status: inpStatus, img: inpImg });
      setEditModal(false);
      resetForm();
      get();
    } catch (error) {
      console.error(error);
    }
  };

  const editor = async () => {
    try {
      await axios.put(`${api}/${editId}`, { name: inpName, status: inpStatus, img: inpImg });
      setEditModal(false);
      resetForm();
      get();
    } catch (error) {
      console.error(error);
    }
  };

  const resetForm = () => {
    setInpName("");
    setInpStatus("");
    setInpImg("");
    setEditId("");
  };

  const cancelModal = () => {
    setEditModal(false);
    resetForm();
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    get();
  }, []);

  return (
    <div className="font-sans">
      <header className="p-4 bg-white shadow">
        <nav className="flex justify-between items-center">
          <img src={logo} alt="logo" className="h-10" />
          <img src={threeline} alt="menu" className="h-8 cursor-pointer" />
        </nav>
        <section className="text-center text-white p-[50px] mt-6 bg-blue-500 rounded-lg">
          <p className="text-3xl sm:text-4xl font-bold">Blog Afrianska</p>
          <p className="text-base sm:text-lg mt-2">
            Lorem ipsum dolor sit amet, consectetur <br className="hidden xl:block" />
            adipiscing elit, sed do eiusmod tempor.
          </p>
        </section>
      </header>

      <main className="p-4 sm:p-6">
        <section className="flex flex-col xl:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex flex-col gap-[20px]">
            <p className="text-[#1F3F68] text-2xl sm:text-3xl xl:text-5xl font-bold">
              Feugiat sodales at nullam tellus.
            </p>
            <p className="text-gray-700 mt-2 sm:mt-4">
              Lorem ipsum dolor sit amet consectetur,<br className="hidden xl:block" /> adipisicing elit. Quia maiores fuga<br className="hidden xl:block" /> quam 
              voluptatibus quo sapiente quod rerum enim<br className="hidden xl:block" /> ipsa assumenda iure facilis quasi minus dolores.
            </p>
             <div className="flex  items-center flex-wrap gap-40">
                  <div>
                    <p className="text-[#1F3F68]">Samatha Leuthex</p>
                    <p>May 5, 3 min read</p>
                  </div>
                  <div className="flex gap-2">
                    <img src={img3} alt="" className="h-6" />
                    <img src={img3} alt="" className="h-6" />
                  </div>
                </div>
          </div>
          <div className="w-full sm:w-auto flex-shrink-0">
            <img src={img1} alt="" className="rounded-lg w-full sm:w-96" />
          </div>
        </section>

        <div className="mb-6 flex flex-col sm:flex-row gap-3 mt-[120px]">
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border px-3 py-2 rounded w-full sm:flex-1"
          />
          <button
            onClick={() => setEditModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
          >
            Add User
          </button>
        </div>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="border rounded-lg p-4 shadow flex flex-col justify-between"
            >
              <div>
                {user.img && (
                  <img
                    src={user.img}
                    alt={user.name}
                    className="w-full h-40 object-cover rounded mb-3"
                  />
                )}
                <p className="font-bold text-lg">{user.name}</p>
                <p className="text-sm text-gray-500 mb-3">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <p className="text-[#1F3F68]">Samatha Leuthex</p>
                    <p>May 5, 3 min read</p>
                  </div>
                  <div className="flex gap-2">
                    <img src={img3} alt="" className="h-6" />
                    <img src={img3} alt="" className="h-6" />
                  </div>
                </div>
                <p className="mt-2">
                  Status:{" "}
                  <span
                    className={`px-2 py-1 rounded text-white ${
                      user.status === "Sale" ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {user.status}
                  </span>
                </p>
              </div>
              <div className="flex justify-between mt-4 gap-2 flex-wrap">
                <button
                  onClick={() => {
                    setEditModal(true);
                    setInpName(user.name);
                    setInpStatus(user.status);
                    setInpImg(user.img);
                    setEditId(user.id);
                  }}
                  className="bg-yellow-500 text-white px-3 py-1 rounded flex-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleterUser(user.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded flex-1"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {editModal && (
          <div className="flex justify-center items-center px-4 mt-6">
            <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
              <h2 className="text-xl font-bold mb-4">{editId ? "Edit User" : "Add User"}</h2>
              <input
                placeholder="Name"
                value={inpName}
                onChange={(e) => setInpName(e.target.value)}
                className="border px-3 py-2 rounded w-full mb-3"
              />
              <input
                placeholder="Status"
                value={inpStatus}
                onChange={(e) => setInpStatus(e.target.value)}
                className="border px-3 py-2 rounded w-full mb-3"
              />
              <input
                placeholder="Image URL"
                value={inpImg}
                onChange={(e) => setInpImg(e.target.value)}
                className="border px-3 py-2 rounded w-full mb-3"
              />
              <div className="flex justify-end gap-2 mt-4 flex-wrap">
                <button
                  onClick={cancelModal}
                  className="bg-gray-400 text-white px-4 py-2 rounded w-full sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  onClick={editId ? editor : newuser}
                  className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
                >
                  {editId ? "Update" : "Save"}
                </button>
              </div>
            </div>
          </div>
        )}

        <section className="mt-10 space-y-10">
          {[...Array(4)].map((_, idx) => (
            <section
              key={idx}
              className="flex flex-col xl:flex-row justify-center items-center gap-6"
            >
              <img src={img2} alt="" className="rounded-lg w-full sm:w-64" />
              <div className="flex flex-col w-full sm:w-[550px]">
                <p className="text-[#1F3F68] text-xl xl:text-3xl mb-2">
                  Feugiat a euismod arcu feugiat posuere morbi. {idx + 1}
                </p>
                <p className="text-gray-700 mb-4">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quia maiores fuga quam voluptatibus.
                </p>
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <div>
                    <p className="text-[#1F3F68]">Samatha Leuthex</p>
                    <p>May 5, 3 min read</p>
                  </div>
                  <div className="flex gap-2">
                    <img src={img3} alt="" className="h-6" />
                    <img src={img3} alt="" className="h-6" />
                  </div>
                </div>
              </div>
            </section>
          ))}
        </section>
      </main>
    </div>
  );
};

export default App;
