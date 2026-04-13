const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// =====================
// 📚 40 VIDEO COURSES
// =====================
let courses = [
{
title:"HTML Basics",
category:"Web",
language:"English",
video:"https://www.youtube.com/embed/qz0aGYrrlhU"
},
{
title:"CSS Basics",
category:"Web",
language:"English",
video:"https://www.youtube.com/embed/1PnVor36_40"
},
{
title:"Web Dev Intro",
category:"Web",
language:"English",
video:"https://www.youtube.com/embed/2u4q2vDLiU0"
},
{
title:"Frontend Basics",
category:"Web",
language:"English",
video:"https://www.youtube.com/embed/G3e-cpL7ofc"
},
{
title:"HTML Advanced",
category:"Web",
language:"English",
video:"https://www.youtube.com/embed/N8YMl4Ezp4g"
},

// JS
{
title:"JavaScript Basics",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/W6NZfCO5SIk"
},
{
title:"JS Intro",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/hdI2bqOjy3c"
},
{
title:"JS Variables",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/PkZNo7MFNFg"
},
{
title:"JS Functions",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/jS4aFq5-91M"
},
{
title:"JS Advanced",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/8dWL3wF_OMw"
},

// PYTHON
{
title:"Python Bangla",
category:"Programming",
language:"Bangla",
video:"https://www.youtube.com/embed/ZB8psiQ_ar4"
},
{
title:"Python Intro",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/kqtD5dpn9C8"
},
{
title:"Python Full",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/_uQrJ0TkZlc"
},
{
title:"Python Basics",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/rfscVS0vtbw"
},
{
title:"Python Advanced",
category:"Programming",
language:"English",
video:"https://www.youtube.com/embed/5w5fF9iKx5A"
},

// AI
{
title:"AI Intro",
category:"AI",
language:"English",
video:"https://www.youtube.com/embed/6l2amPHwoUI"
},
{
title:"AI Basics",
category:"AI",
language:"English",
video:"https://www.youtube.com/embed/aircAruvnKk"
},
{
title:"ML Intro",
category:"AI",
language:"English",
video:"https://www.youtube.com/embed/7eh4d6sabA0"
},
{
title:"AI Deep",
category:"AI",
language:"English",
video:"https://www.youtube.com/embed/GwIo3gDZCVQ"
},
{
title:"AI Full",
category:"AI",
language:"English",
video:"https://www.youtube.com/embed/2ePf9rue1Ao"
},

// BANGAL
{
title:"Bangla Web Dev",
category:"Web",
language:"Bangla",
video:"https://www.youtube.com/embed/ZJqu2RKsn-I"
},
{
title:"Bangla HTML",
category:"Web",
language:"Bangla",
video:"https://www.youtube.com/embed/A2NqIew9Pzo"
},
{
title:"Bangla CSS",
category:"Web",
language:"Bangla",
video:"https://www.youtube.com/embed/ydLmEshuZG4"
},
{
title:"Bangla JS",
category:"Programming",
language:"Bangla",
video:"https://www.youtube.com/embed/8WzSEikpHk8"
},
{
title:"Bangla Start",
category:"Web",
language:"Bangla",
video:"https://www.youtube.com/embed/oGdt3tzo074"
},

// HINDI
{
title:"Hindi Web",
category:"Web",
language:"Hindi",
video:"https://www.youtube.com/embed/qvUxG2a8QHs"
},
{
title:"Hindi HTML",
category:"Web",
language:"Hindi",
video:"https://www.youtube.com/embed/XV-lIaO00H8"
},
{
title:"Hindi CSS",
category:"Web",
language:"Hindi",
video:"https://www.youtube.com/embed/sWhqqiJuypA"
},
{
title:"Hindi JS",
category:"Programming",
language:"Hindi",
video:"https://www.youtube.com/embed/dfPwdJGRmdc"
},
{
title:"Hindi Full",
category:"Web",
language:"Hindi",
video:"https://www.youtube.com/embed/MBGhJFTULBo"
}
];

// =====================
app.get("/courses",(req,res)=>{
res.json(courses);
});

// filter
app.get("/filter",(req,res)=>{
let {language,category} = req.query;

let data = courses;

if(language){
data = data.filter(c=>c.language===language);
}

if(category){
data = data.filter(c=>c.category===category);
}

res.json(data);
});

// search
app.get("/search",(req,res)=>{
let q = req.query.q?.toLowerCase() || "";
let result = courses.filter(c=>c.title.toLowerCase().includes(q));
res.json(result);
});

app.listen(3000,()=>{
console.log("🚀 SkillNova 40 COURSE SYSTEM RUNNING");
});
