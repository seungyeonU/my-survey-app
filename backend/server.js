const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(bodyParser.json());
app.use(require("cors")()); // CORS 허용

// 설문 응답 저장
app.post("/submit", (req, res) => {
  const data = req.body;
  const responses = JSON.parse(fs.readFileSync("responses.json", "utf-8") || "[]");
  responses.push(data);
  fs.writeFileSync("responses.json", JSON.stringify(responses, null, 2));
  res.json({ message: "응답이 저장되었습니다." });
});

// 설문 응답 조회
app.get("/responses", (req, res) => {
  const responses = JSON.parse(fs.readFileSync("responses.json", "utf-8") || "[]");
  res.json(responses);
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
