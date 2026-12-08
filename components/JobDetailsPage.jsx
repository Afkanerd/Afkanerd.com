"use client";

import Link from "next/link";
import { Box, Container, Stack, Typography, Grid, Button } from "@mui/material";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const divider = {
  border: "0",
  borderTop: "1px solid rgba(255,255,255,0.1)",
  margin: "1rem 0",
};

const sectionTitleSx = { fontWeight: 600, mb: 2, letterSpacing: "-0.01em" };
const bodySx = { color: "text.secondary", lineHeight: 1.7 };

function ListItem({ item }) {
  if (Array.isArray(item)) {
    const [lead, rest] = item;
    return (
      <li>
        <Box component="strong" sx={{ color: "#fff", fontWeight: 600 }}>
          {lead}:
        </Box>{" "}
        {rest}
      </li>
    );
  }
  return <li>{item}</li>;
}

function BulletList({ items, spacing = 1.5 }) {
  return (
    <Stack
      component="ul"
      spacing={spacing}
      sx={{ pl: 2, m: 0, color: "text.secondary", lineHeight: 1.6 }}
    >
      {items.map((item, i) => (
        <ListItem key={i} item={item} />
      ))}
    </Stack>
  );
}

function MetaItem({ label, children, mono }) {
  return (
    <Box>
      <Typography variant="overline" sx={{ color: "text.secondary", fontWeight: 700 }}>
        {label}
      </Typography>
      <Typography
        variant={mono ? "body2" : "body1"}
        sx={{
          mt: 0.5,
          fontWeight: mono ? 400 : 500,
          ...(mono && { color: "text.secondary", fontFamily: "monospace", lineHeight: 1.6 }),
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}

export default function JobDetailsPage({ job }) {
  const mailto = `mailto:${job.applyEmail}?subject=${encodeURIComponent(job.applySubject)}`;

  return (
    <>
      <SiteHeader />

      <Container maxWidth="lg">
        <Stack spacing={3} pt={16} pb={6}>
          <Typography
            component={Link}
            href="/careers"
            variant="body2"
            sx={{
              color: "text.secondary",
              fontFamily: "monospace",
              textDecoration: "none",
              width: "fit-content",
              "&:hover": { color: "#fff" },
            }}
          >
            &lt;- Back to open roles
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "3.5rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            {job.title}
          </Typography>
        </Stack>

        <hr style={divider} />

        <Grid container spacing={{ xs: 6, md: 8 }} py={4}>
          {/* Sidebar: role metadata */}
          <Grid size={{xs: 12, md: 4}}>
            <Stack spacing={4} sx={{ position: { md: "sticky" }, top: "120px" }}>
              <MetaItem label="Department">{job.department}</MetaItem>
              <MetaItem label="Location">{job.location}</MetaItem>
              <MetaItem label="Type">{job.type}</MetaItem>
              {job.compensation && <MetaItem label="Compensation">{job.compensation}</MetaItem>}
              {job.start && <MetaItem label="Start">{job.start}</MetaItem>}
              {job.deadline && <MetaItem label="Application deadline">{job.deadline}</MetaItem>}
              {job.stack && (
                <MetaItem label="Stack" mono>
                  {job.stack}
                </MetaItem>
              )}

              <Button
                variant="contained"
                href={mailto}
                sx={{
                  textTransform: "none",
                  backgroundColor: "#fff",
                  color: "#000",
                  fontWeight: 600,
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.9)" },
                }}
              >
                Apply via Email
              </Button>
            </Stack>
          </Grid>

          {/* Main content */}
          <Grid size={{xs: 12, md: 8}}>
            <Stack spacing={12}>
              <Box>
                <Typography variant="h5" sx={sectionTitleSx}>
                  About Afkanerd
                </Typography>
                <Stack spacing={2}>
                  {job.about.map((p, i) => (
                    <Typography key={i} variant="body1" sx={bodySx}>
                      {p}
                    </Typography>
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="h5" sx={sectionTitleSx}>
                  The role
                </Typography>
                <Stack spacing={2}>
                  {job.role.map((p, i) => (
                    <Typography key={i} variant="body1" sx={bodySx}>
                      {p}
                    </Typography>
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="h5" sx={sectionTitleSx}>
                  What you&apos;ll do
                </Typography>
                <BulletList items={job.responsibilities} />
              </Box>

              <Box>
                <Typography variant="h5" sx={sectionTitleSx}>
                  What we&apos;re looking for
                </Typography>
                <Stack spacing={3}>
                  {job.requirements.map((group) => (
                    <Box key={group.heading}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                        {group.heading}
                      </Typography>
                      <BulletList items={group.items} />
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="h5" sx={sectionTitleSx}>
                  What we offer
                </Typography>
                <BulletList items={job.offer} />
              </Box>

              <hr style={divider} />

              {/* How to apply */}
              <Box
                sx={{
                  p: 4,
                  borderRadius: "2px",
                  backgroundColor: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <Typography variant="h5" sx={{ ...sectionTitleSx, fontWeight: 700 }}>
                  How to apply
                </Typography>

                <Typography variant="body1" sx={{ ...bodySx, mb: 3 }}>
                  Send the following to{" "}
                  <Box component="span" sx={{ fontWeight: 600, color: "#fff", fontFamily: "monospace" }}>
                    {job.applyEmail}
                  </Box>{" "}
                  with the subject line{" "}
                  <Box component="span" sx={{ color: "primary.main", fontFamily: "monospace" }}>
                    &quot;{job.applySubject}&quot;
                  </Box>
                  :
                </Typography>

                <Stack
                  component="ol"
                  spacing={1}
                  sx={{ pl: 2.5, m: 0, mb: 3, color: "text.secondary", lineHeight: 1.6 }}
                >
                  {job.applyInclude.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </Stack>

                {job.applyNote && (
                  <Typography variant="body1" sx={{ ...bodySx, mb: 3 }}>
                    {job.applyNote}
                  </Typography>
                )}

                {job.deadline && (
                  <Typography variant="body1" sx={{ ...bodySx, mb: 3 }}>
                    <Box component="strong" sx={{ color: "#fff" }}>
                      Application deadline:
                    </Box>{" "}
                    {job.deadline}
                  </Typography>
                )}

                <Button
                  variant="outlined"
                  href={mailto}
                  sx={{
                    textTransform: "none",
                    borderColor: "rgba(255,255,255,0.2)",
                    color: "#fff",
                    "&:hover": { borderColor: "#fff" },
                  }}
                >
                  Launch Mail Client
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
      <SiteFooter />
    </>
  );
}
