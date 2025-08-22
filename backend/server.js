const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(bodyParser.json());
app.use(require("cors")());
app.use(express.static("../frontend"));

// 설문 등록
app.post("/register", (req, res) => {
  let surveys = [];
  try {
    surveys = JSON.parse(fs.readFileSync("surveys.json", "utf-8") || "[]");
  } catch {}
  surveys.push(req.body);
  fs.writeFileSync("surveys.json", JSON.stringify(surveys, null, 2));
  res.json({ message: "설문 등록 완료" });
});

// 등록 설문 조회
app.get("/surveys", (req, res) => {
  let surveys = [];
  try {
    surveys = JSON.parse(fs.readFileSync("surveys.json", "utf-8") || "[]");
  } catch {}
  res.json(surveys);
});

// 설문 응답 저장
app.post("/submit", (req, res) => {
  let responses = [];
  try {
    responses = JSON.parse(fs.readFileSync("responses.json", "utf-8") || "[]");
  } catch {}
  responses.push(req.body);
  fs.writeFileSync("responses.json", JSON.stringify(responses, null, 2));
  res.json({ message: "응답이 저장되었습니다." });
});

// 설문 응답 조회
app.get("/responses", (req, res) => {
  let responses = [];
  try {
    responses = JSON.parse(fs.readFileSync("responses.json", "utf-8") || "[]");
  } catch {}
  res.json(responses);
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
