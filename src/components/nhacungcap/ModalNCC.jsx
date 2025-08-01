import React from "react";
import {
  Box,
  Button,
  Modal,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

function ModalNCC({
  openModal,
  setOpenModal,
  nhaCungCap,
  setNhaCungCap,
  handleSubmit,
}) {
  const handleClose = () => setOpenModal(false);
  const handleChange = (e) => {
    setNhaCungCap({
      ...nhaCungCap,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <Modal open={openModal} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 600,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow: 24,
          p: 4,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Thêm Nhà Cung Cấp
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Box sx={{ display: "flex", gap: 2 }}>
              {/* Cột 1 */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <TextField
                  label="Mã Nhà CC"
                  placeholder="NCC001"
                  variant="outlined"
                  name="id"
                  value={nhaCungCap.id}
                  size="small"
                  onChange={handleChange}
                  fullWidth
                />
                <TextField
                  label="Tên Nhà CC"
                  variant="outlined"
                  name="tennhacc"
                  value={nhaCungCap.tennhacc}
                  size="small"
                  onChange={handleChange}
                  fullWidth
                />
              </Box>

              {/* Cột 2 */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <TextField
                  label="Địa chỉ"
                  variant="outlined"
                  name="diachi"
                  value={nhaCungCap.diachi}
                  size="small"
                  onChange={handleChange}
                  fullWidth
                />
                <TextField
                  label="SĐT"
                  variant="outlined"
                  name="sdt"
                  value={nhaCungCap.sdt}
                  size="small"
                  onChange={handleChange}
                  fullWidth
                />
              </Box>
            </Box>

            <TextField
              label="Mã số thuế"
              variant="outlined"
              name="masothue"
              value={nhaCungCap.masothue}
              size="small"
              onChange={handleChange}
              fullWidth
            />

            <Stack direction="row" justifyContent="flex-end" spacing={2}>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleClose}
              >
                Huỷ
              </Button>
              <Button variant="contained" color="primary" type="submit">
                Lưu
              </Button>
            </Stack>
          </Stack>
        </form>
      </Box>
    </Modal>
  );
}

export default ModalNCC;
