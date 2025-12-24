require("dotenv").config(); 
const axios = require("axios");

axios.get(
  "https://generativelanguage.googleapis.com/v1/models",
  {
    headers: {
      "X-Goog-Api-Key": process.env.GEMINI_API_KEY
    }
  }
).then(res => {
  console.log(JSON.stringify(res.data, null, 2));
}).catch(err => {
  console.error(err.response?.data || err.message);
});
