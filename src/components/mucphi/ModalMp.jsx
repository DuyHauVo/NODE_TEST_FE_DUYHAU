import React from "react";
import {
  Modal,
  Box,
  TextField,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

function ModalMp({ openModal, setOpenModal, setMucphi, mucphi, handleSubmit }) {
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    bgcolor: "background.paper",
    boxShadow: 24,
    borderRadius: 3,
    p: 4,
  };

  const handleClose = () => setOpenModal(false);

  const handleChange = (e) => {
    setMucphi({
      ...mucphi,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Modal open={openModal} onClose={handleClose}>
      <Box sx={style}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Nhập thông tin
          </Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Box
          component="form"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            label="Mã Mức Phí"
            placeholder="MP01"
            variant="standard"
            name="mamp"
            value={mucphi.mamp}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Đơn Giá"
            placeholder="10.000"
            variant="standard"
            name="dongia"
            value={mucphi.dongia}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            label="Mô Tả"
            placeholder="Dịch Vụ"
            variant="standard"
            name="mota"
            value={mucphi.mota}
            onChange={handleChange}
            fullWidth
          />
        </Box>

        {/* Action buttons */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 1,
            mt: 4,
          }}
        >
          <Button onClick={handleClose} color="inherit">
            Hủy
          </Button>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Lưu
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

export default ModalMp;
