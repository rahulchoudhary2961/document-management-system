import React, { useState } from "react";
import { Box, Paper, Typography, Button, Collapse, Chip } from "@mui/material";
import NavHeading from "./NavHeading";

const AboutUs = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      gap="1rem"
    >
      <NavHeading heading="About Us" />
      <Paper
        sx={{
          padding: { xs: "2rem", md: "4rem" },
          margin: "2rem",
          maxWidth: "70rem",
          width: "100%",
        }}
      >
        <Typography variant="h3" component="p" fontWeight="bold" color="primary">
          About
        </Typography>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
          gap="1rem"
          marginTop={2}
        >
          <Chip label="Interactive Portfolio Demo" color="primary" variant="outlined" />
          <Typography variant="body1">DB-GROUP</Typography>
          <Typography fontStyle="italic" variant="body2">
            DB GROUP OF INDUSTRIES
          </Typography>
          <Typography>
            Welcome to DB Group, where document workflows are simplified through a
            platform built for access control, collaboration, versioning, and
            structured document discovery. This portfolio edition demonstrates how
            teams can organize records, manage departments, process requests, and
            keep information accessible without losing control over visibility.
          </Typography>
          <Collapse in={showMore} collapsedSize={0} sx={{ width: "100%" }}>
            <Box
              sx={{
                display: "grid",
                gap: 2,
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                width: "100%",
                marginTop: 1,
              }}
            >
              <Paper variant="outlined" sx={{ padding: "1.25rem" }}>
                <Typography variant="h6" color="primary" gutterBottom>
                  Workflow Focus
                </Typography>
                <Typography variant="body2">
                  The application supports document uploads, department-based
                  organization, access control, and streamlined retrieval.
                </Typography>
              </Paper>
              <Paper variant="outlined" sx={{ padding: "1.25rem" }}>
                <Typography variant="h6" color="primary" gutterBottom>
                  Team Collaboration
                </Typography>
                <Typography variant="body2">
                  Users can request access, review document versions, and receive
                  updates through a notification-driven workflow.
                </Typography>
              </Paper>
              <Paper variant="outlined" sx={{ padding: "1.25rem" }}>
                <Typography variant="h6" color="primary" gutterBottom>
                  Public Demo Ready
                </Typography>
                <Typography variant="body2">
                  This version is adapted for portfolio use with guest access,
                  seeded demo data, and a self-contained experience.
                </Typography>
              </Paper>
            </Box>
          </Collapse>
          <Button variant="contained" onClick={() => setShowMore((prev) => !prev)}>
            {showMore ? "Show Less" : "Read More"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default AboutUs;
