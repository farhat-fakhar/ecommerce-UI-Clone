import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import Zoom from '@mui/material/Zoom';

const ToolTip = ({ icon, title }) => {
  return (
    <>
      <Tooltip
        title={title}
        placement="top"
        arrow
        TransitionComponent={Zoom}
        TransitionProps={{ timeout: 200 }}
      
        componentsProps={{
          tooltip: {
            sx: {
              bgcolor: "#009f7f",
              color: "white",
              fontSize: "12px",
              padding: "6px 8px",
              fontWeight: "500",
            },
          },
        }}
      >
        <IconButton>{icon}</IconButton>
      </Tooltip>
    </>
  );
};

export default ToolTip;
