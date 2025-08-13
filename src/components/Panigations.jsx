import React from "react";
import {
  Pagination,
  Stack,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";

function Panigations({ totalPages, page, handleOnchange, limit, setLimit }) {
  const limitOptions = [5, 10, 25];

  return (
    <Stack direction="row" className="px-3 justify-between mt-3">
      {/* MUI Pagination */}
      <Pagination
        count={totalPages} // ✅ Bạn cần truyền prop này từ cha vào Table
        page={page}
        onChange={(event, value) => handleOnchange(value)}
        color="primary"
      />

      {/* MUI Page size selector */}
      <FormControl size="small" sx={{ minWidth: 120 }}>
        <InputLabel id="limit-label">Dòng/trang</InputLabel>
        <Select
          labelId="limit-label"
          value={limit}
          label="Dòng/trang"
          onChange={(e) => setLimit(Number(e.target.value))}
        >
          {limitOptions.map((e) => (
            <MenuItem key={e} value={e}>
              {e}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
}

export default Panigations;
