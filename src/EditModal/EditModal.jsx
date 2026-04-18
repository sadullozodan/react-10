import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { Button, TextField } from "@mui/material";
export default function EditModal(props) {
  const { open, setOpen, avatar, setAvatar, name, setName, editUser } = props;
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      role="alertdialog"
    >
      <DialogTitle id="alert-dialog-title">{"Add modal"}</DialogTitle>
      <DialogContent>
        <TextField
          value={avatar}
          onChange={(e) => setAvatar(e.target.value)}
          label="avatar"
        />
        <TextField
          value={name}
          onChange={(e) => setName(e.target.value)}
          label="name"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={() => setOpen(false)} autoFocus>
          Disagree
        </Button>
        <Button onClick={editUser}>Agree</Button>
      </DialogActions>
    </Dialog>
  );
}
