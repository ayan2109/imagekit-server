// server.js (or index.js)
const express = require("express");
const ImageKit = require("imagekit");
const cors = require("cors");

const app = express();
app.use(cors());

const imagekit = new ImageKit({
  publicKey: "public_JR9f6tOlrCcMolEqI+1tSYuJuCs=",
  privateKey: "private_chVF/ZiHpoM/+wf5r8RN8AiRfwU=", // keep this secret
  urlEndpoint: "https://ik.imagekit.io/7bftrbfy5j",
});

app.get("/auth", (req, res) => {
  var result = imagekit.getAuthenticationParameters();
  res.send(result);
});


app.listen(5000, () => console.log("Server running on port 5000"));
