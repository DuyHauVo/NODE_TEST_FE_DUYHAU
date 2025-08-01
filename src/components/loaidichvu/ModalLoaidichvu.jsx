import React from "react";
import Modal from "../Modal";
import { TextField, Button, Stack } from "@mui/material";

function ModalLoaidichvu({
  openModal,
  setOpenModal,
  dichvu,
  setDichVu,
  handleSubmit,
}) {
  const handleClose = () => {
    setOpenModal(false);
  };
  const handleChange = (e) => {
    setDichVu({
      ...dichvu,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Modal open={openModal} onClose={handleClose} title="Thêm Dịch Vụ">
      <form onSubmit={handleSubmit}>
        <Stack spacing={3}>
          <TextField
            label="Mã Dịch Vụ"
            placeholder="DV001"
            variant="outlined"
            name="maloaidv"
            value={dichvu.maloaidv}
            size="small"
            onChange={handleChange}
          />

          <TextField
            label="Tên Dịch Vụ"
            variant="outlined"
            name="tenloaidv"
            value={dichvu.tenloaidv}
            size="small"
            onChange={handleChange}
            fullWidth
          />

          <Stack direction="row" justifyContent="flex-end" spacing={2}>
            <Button variant="outlined" color="secondary" onClick={handleClose}>
              Huỷ
            </Button>
            <Button variant="contained" color="primary" type="submit">
              Lưu
            </Button>
          </Stack>
        </Stack>
      </form>
    </Modal>
  );
}

export default ModalLoaidichvu;
