import React, { useState, useEffect } from "react";
import axios from "axios";
import UserItem from "../UserItem/UserItem";
import { Box, Button, Avatar } from "@mui/material";
import { url } from "../../Const/Const";
import Dialog from "@mui/material/Dialog";
import AddModal from "../AddModal/AddModal";
import EditModal from "../EditModal/EditModal";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);

  const [avatar, setAvatar] = useState("");
  const [name, setName] = useState("");

  const [openEdit, setOpenEdit] = useState(false);
  const [avatarEdit, setAvatarEdit] = useState("");
  const [nameEdit, setNameEdit] = useState("");
  const [idx, setIdx] = useState(null);

  const [openInfo, setOpenInfo] = useState(false);
  const [user, setUser] = useState({});

  const [search, setSearch] = useState("");

  const getUsers = async () => {
    try {
      const { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  
  const onDelete = async (id) => {
    try {
      await axios.delete(`${url}/${id}`);
      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

 
  const addUser = async () => {
    try {
      await axios.post(url, {
        avatar,
        fullName: name,
        status: false,
      });

      setAvatar("");
      setName("");
      setOpen(false);
      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

 
  const handleOpenEdit = (user) => {
    setOpenEdit(true);
    setAvatarEdit(user.avatar);
    setNameEdit(user.fullName);
    setIdx(user.id);
  };

  
  const editUser = async () => {
    try {
      await axios.put(`${url}/${idx}`, {
        avatar: avatarEdit,
        fullName: nameEdit,
        status: false,
      });

      setOpenEdit(false);
      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

  
  const handleInfo = (user) => {
    setUser(user);
    setOpenInfo(true);
  };

  
  const filteredUsers = users.filter((u) => u.fullName?.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-5  ">
      <div className="flex justify-between ">
      <Button className="mt-[10px] ml-[30px]" variant="contained" onClick={() => setOpen(true)}>
        Add +
      </Button>
      </div>

      <AddModal
        open={open}
        setOpen={setOpen}
        avatar={avatar}
        setAvatar={setAvatar}
        name={name}
        setName={setName}
        addUser={addUser}
      />

     
      <div className="flex items-center gap-2 mt-5 mb-5">
        <input
          type="text"
          placeholder="Search user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border-2 border-gray-400 px-4 py-2 rounded-xl w-[320px] outline-none focus:border-blue-500"
        />

        {search && (
          <button
            onClick={() => setSearch("")}
            className="bg-red-500 text-white px-3 py-2 rounded-xl"
          >
            Clear
          </button>
        )}
      </div>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {filteredUsers.map((user) => (
          <UserItem
            key={user.id}
            item={user}
            onDelete={() => onDelete(user.id)}
            onEdit={() => handleOpenEdit(user)}
            onInfo={() => handleInfo(user)}
          />
        ))}
      </Box>

      
      <Dialog open={openInfo} onClose={() => setOpenInfo(false)}>
        <div className="p-5 text-center">
          <Avatar
            src={user.avatar}
            sx={{ width: 100, height: 100, margin: "auto" }}
          />
          <h2 className="mt-3 text-xl font-bold">{user.fullName}</h2>
        </div>
      </Dialog>

      <EditModal
        open={openEdit}
        setOpen={setOpenEdit}
        avatar={avatarEdit}
        setAvatar={setAvatarEdit}
        name={nameEdit}
        setName={setNameEdit}
        editUser={editUser}
      />
    </div>
  );
}