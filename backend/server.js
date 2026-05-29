const express = require("express");
const cors = require("cors");
const invoiceRoutes = require("./routes/invoice");

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/invoice", invoiceRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));