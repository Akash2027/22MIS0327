const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());

const AUTH_URL = "http://4.224.186.213/evaluation-service/auth";
const DATA_URL = "http://4.224.186.213/evaluation-service/notifications";

// your credentials
const authBody = {
  email: "akash.k2022a@vitstudent.ac.in",
  name: "akash",
  rollNo: "22mis0327",
  accessCode: "SfFuWg",
  clientID: "eb404933-5eaa-4cd7-b36c-fd515db3b595",
  clientSecret: "jaFRUXVexZGyasBF"
};

app.get("/notifications", async (req, res) => {
  try {
    // STEP 1: get fresh token
    const authRes = await axios.post(AUTH_URL, authBody);
    const token = authRes.data.access_token;

    console.log("NEW TOKEN FETCHED");

    // STEP 2: use token
    const response = await axios.get(DATA_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    res.json(response.data);

  } catch (error) {
    console.error("ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});