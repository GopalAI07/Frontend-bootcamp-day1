import React from "react";

import Skeleton from "@mui/material/Skeleton";

import Stack from "@mui/material/Stack";

function App(){
    return(
        <>
    <Stack spacing={1}>
      <Skeleton
        variant="text"
        width={200}
        height={40}
      />

      <Skeleton
        variant="rectangular"
        width={300}
        height={120}
      />

      <Skeleton
        variant="circular"
        width={50}
        height={50}
        color="red"
      />
    </Stack>
        </>
    )
}

export default App