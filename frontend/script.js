// SPA 페이지 전환
function showPage(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');

  if(pageId === 'home') loadSurveyList();
  if(pageId === 'survey') loadSurveySelect();
  if(pageId === 'result') loadResponses();
  if(pageId === 'translate') loadTranslatePage();
}

// Home
async function loadSurveyList(){
  const res = await fetch("http://localhost:3000/surveys");
  const surveys = await res.json();
  const container = document.getElementById("surveyList");
  container.innerHTML = surveys.map((s,i)=>`<p>${s.title} - 위치: ${s.location}</p>`).join("");
}

// 설문 등록 - DIY 문항
let questionCount = 0;
function addQuestion(){
  questionCount++;
  const div = document.createElement("div");
  div.className = "question";
  div.id = "q"+questionCount;
  div.innerHTML = `문항 ${questionCount}: <input type="text" name="q${questionCount}" required />
                   <button type="button" onclick="removeQuestion('${div.id}')">삭제</button>`;
  document.getElementById("questions").appendChild(div);
}
function removeQuestion(id){ document.getElementById(id).remove(); }

// 설문 등록 제출
document.getElementById("registerForm").addEventListener("submit", async (e)=>{
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target));
  const questions = [];
  for(let key in formData){
    if(key.startsWith("q")) questions.push(formData[key]);
  }
  const data = { title: formData.title, location: formData.location, questions };
  const res = await fetch("http://localhost:3000/register", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
  const result = await res.json();
  document.getElementById("registerMsg").innerText = result.message;
  e.target.reset();
  document.getElementById("questions").innerHTML="";
});

// 설문 선택
async function loadSurveySelect(){
  const res = await fetch("http://localhost:3000/surveys");
  const surveys = await res.json();
  const container = document.getElementById("surveySelect");
  container.innerHTML = surveys.map((s,i)=>{
    return `<button onclick="selectSurvey(${i})">${s.title}</button>`;
  }).join("");
}

// 설문 참여
function selectSurvey(index){
  window.selectedSurvey = index;
  const resDiv = document.getElementById("surveyForm");
  resDiv.style.display="block";
  resDiv.innerHTML = ""; // 초기화
  fetch("http://localhost:3000/surveys").then(r=>r.json()).then(surveys=>{
    const survey = surveys[index];
    survey.questions.forEach((q,i)=>{
      const div = document.createElement("div");
      div.innerHTML = `${q}: <input name="a${i}" required />`;
      resDiv.appendChild(div);
    });
    const submitBtn = document.createElement("button");
    submitBtn.type="submit";
    submitBtn.textContent = "제출";
    resDiv.appendChild(submitBtn);
  });
  document.getElementById("surveyMsg").innerText="";
}

document.getElementById("surveyForm").addEventListener("submit", async (e)=>{
  e.preventDefault();
  const formData = Object.fromEntries(new FormData(e.target));
  formData.surveyId = window.selectedSurvey;
  const res = await fetch("http://localhost:3000/submit", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body: JSON.stringify(formData)
  });
  const result = await res.json();
  document.getElementById("surveyMsg").innerText = result.message;
  e.target.reset();
  e.target.style.display="none";
});

// 설문 결과보기
async function loadResponses(){
  const res = await fetch("http://localhost:3000/responses");
  const responses = await res.json();
  const container = document.getElementById("responses");
  container.innerHTML = responses.map(r=>`<p>설문ID: ${r.surveyId} | 응답: ${JSON.stringify(r)}</p>`).join("");
}

// 설문 번역 기능
async function loadTranslatePage(){
  const res = await fetch("http://localhost:3000/surveys");
  const surveys = await res.json();
  const container = document.getElementById("translateSelect");
  container.innerHTML = surveys.map((s,i)=>`<button onclick="selectTranslateSurvey(${i})">${s.title}</button>`).join("");
}

let selectedTranslateSurvey = null;
function selectTranslateSurvey(index){
  window.selectedTranslateSurvey = index;
  document.getElementById("translatedSurvey").innerHTML = "";
}

async function translateSurvey(){
  if(selectedTranslateSurvey === null){
    alert("번역할 설문을 선택해주세요.");
    return;
  }
  const lang = document.getElementById("langSelect").value;
  const res = await fetch("http://localhost:3000/surveys");
  const surveys = await res.json();
  const survey = surveys[selectedTranslateSurvey];

  // 간단 예시: 실제 API 연동 가능
  const translatedQuestions = survey.questions.map(q => `[${lang}] ${q}`);

  document.getElementById("translatedSurvey").innerHTML = `
    <h3>${survey.title} - 번역(${lang})</h3>
    <ul>${translatedQuestions.map(q=>`<li>${q}</li>`).join("")}</ul>
  `;
}
