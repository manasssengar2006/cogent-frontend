const express = require("express");
const fetch = require("node-fetch");
const router = express.Router();
const cors = require("cors");
const contactRoute = require("./api/contact");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

app.use("/api/contact", contactRoute);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Proxy server listening at http://localhost:${port}`));

router.post("/", async (req, res) => {
  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycbwCU4BFNiSp1AnsO7OITyLopwpKytbaPudu_QR2tz2WhWQAi9XHn34HbkFUP2jtZ_hj/exec", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const text = await response.text(); // Use .text() instead of .json()
    res.status(200).send({ message: "Data sent to Google Sheets", response: text });
  } catch (error) {
    console.error("Proxy server error:", error.message);
    res.status(500).json({ message: "Proxy server error" });
  }
});

module.exports = router;
