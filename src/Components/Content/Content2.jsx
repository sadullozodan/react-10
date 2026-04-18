import React, { useState, useEffect } from "react";
import axios from "axios";
import UserItem from "../UserItem/UserItem";
import { Box, Button, TextField, Avatar } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import AddModal from "../../AddModal/AddModal";
import EditModal from "../../EditModal/EditModal";
import { url } from "../../Const/Const";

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

  async function getUsers() {
    try {
      const { data } = await axios.get(url);
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  }

  const onDelete = async (id) => {
    try {
      await axios.delete(`${url}/${id}`);
      getUsers();
    } catch (error) {
      console.error(error);
    }
  };

  const addUser = async () => {
    let user = {
      avatar: avatar,
      fullName: name,
      status: false,
    };
    try {
      await axios.post(url, user);
      getUsers();
      setOpen(false);
      setAvatar("");
      setName("");
    } catch (error) {
      console.error(error);
    }
  };

  const handleOpenEdit = (user) => {
    setOpenEdit(true);
    setAvatarEdit(user.avatar);
    setNameEdit(user.fullName);
    setIdx(user.id);
  };

  const editUser = async () => {
    let user = {
      avatar: avatarEdit,
      fullName: nameEdit,
      status: false,
    };
    try {
      await axios.put(`${url}/${idx}`, user);
      getUsers();
      setOpenEdit(false);
    } catch (error) {
      console.error(error);
    }
  };

  function handleInfo(user) {
    setOpenInfo(true);
    setUser(user);
  }

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Add +
      </Button>
      <AddModal
        open={open}
        setOpen={setOpen}
        avatar={avatar}
        setAvatar={setAvatar}
        name={name}
        setName={setName}
        addUser={addUser}
      />
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        {users.map((user) => (
          <UserItem
            key={user.id}
            onDelete={() => onDelete(user.id)}
            onEdit={() => handleOpenEdit(user)}
            onInfo={() => handleInfo(user)}
            item={user}
          />
        ))}

        <Dialog
          open={openInfo}
          onClose={() => setOpenInfo(false)}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          role="alertdialog"
        >
          <Avatar
            alt="Remy Sharp"
            sx={{ width: 200, height: 100 }}
            src={user.avatar}
          />
          <h1>{user.fullName}</h1>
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
      </Box>
    </>
  );
}
