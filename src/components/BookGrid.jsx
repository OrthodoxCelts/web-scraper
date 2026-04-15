import React from "react";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Rating from "@mui/material/Rating";
import Box from "@mui/material/Box";

const RATING_MAP = {
  One: 1,
  Two: 2,
  Three: 3,
  Four: 4,
  Five: 5,
};

function BookCard({ book }) {
  const inStock = book.availability?.toLowerCase().includes("in stock");

  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRadius: 3,
        transition: "transform 0.2s, box-shadow 0.2s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight={600}
          gutterBottom
          sx={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            minHeight: "48px",
          }}
          title={book.title}
        >
          {book.title}
        </Typography>

        <Rating
          value={RATING_MAP[book.rating] || 0}
          readOnly
          size="small"
          sx={{ mb: 1.5 }}
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            mt: 1,
            flexWrap: "nowrap",
          }}
        >
          <Typography variant="h6" fontWeight={700} color="text.primary" noWrap>
            {book.price}
          </Typography>
          <Chip
            label={inStock ? "In Stock" : "Out of Stock"}
            size="small"
            color={inStock ? "success" : "error"}
            variant="outlined"
            sx={{ flexShrink: 0 }}
          />
        </Box>
        {/* <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 1 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary">
            {book.price}
          </Typography>
          <Chip
            label={inStock ? "In Stock" : "Out of Stock"}
            size="small"
            color={inStock ? "success" : "error"}
            variant="outlined"
          />
        </Box> */}
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          variant="contained"
          fullWidth
          href={book.link}
          target="_blank"
          rel="noopener noreferrer"
          sx={{ borderRadius: 2, textTransform: "none", fontWeight: 600 }}
        >
          View Book
        </Button>
      </CardActions>
    </Card>
  );
}

function BookGrid({ listings }) {
  if (!listings || listings.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 10, color: "text.secondary" }}>
        <Typography variant="h2" sx={{ mb: 1 }}>
          📚
        </Typography>
        <Typography variant="h6" fontWeight={500}>
          No books found
        </Typography>
        <Typography variant="body2">Try scraping again</Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {listings.map((book, index) => (
        <Grid item key={index} xs={12} sm={6} md={4} lg={3}>
          <BookCard book={book} />
        </Grid>
      ))}
    </Grid>
  );
}

export default BookGrid;
