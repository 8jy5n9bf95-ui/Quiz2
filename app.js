const concepts = {
  even_intuition: "Even input/output rule",
  odd_intuition: "Odd input/output rule",
  neither: "Even / odd / neither",
  whole_function: "Whole function vs one pair",
  zero_odd: "Why odd functions need f(0)=0",
  coordinates: "Input-output ↔ coordinates",
  even_geometry: "Even-function y-axis symmetry"
};

const questions = [
  {
    id:"e1", concept:"even_intuition", tag:"⚡ Quick Check",
    title:"An even function has one known pair.",
    sub:"What must the missing output be?",
    visual:{type:"pair",left:"4 → −7",right:"−4 → ?"},
    options:["−7","7","4","Cannot know"], answer:0,
    hints:[
      "For an even function, compare opposite inputs.",
      "Opposite inputs must have the same output.",
      "The output at 4 is −7, so the output at −4 must also be −7."
    ],
    explanation:"Even means opposite inputs give the same output."
  },
  {
    id:"o1", concept:"odd_intuition", tag:"⚡ Quick Check",
    title:"Now an odd function.",
    sub:"What must the missing output be?",
    visual:{type:"pair",left:"−5 → 12",right:"5 → ?"},
    options:["12","−12","5","Cannot know"], answer:1,
    hints:[
      "For odd behaviour, both signs change.",
      "The input changes from −5 to 5. What must happen to the output?",
      "The opposite of 12 is −12."
    ],
    explanation:"Odd means opposite inputs give opposite outputs."
  },
  {
    id:"n1", concept:"neither", tag:"🪤 Misconception Trap",
    title:"Even, odd, or neither?",
    sub:"Use only the opposite-input pair shown.",
    visual:{type:"pair",left:"3 → 5",right:"−3 → 8"},
    options:["Even","Odd","Neither"], answer:2,
    hints:[
      "First ask whether the outputs are the same.",
      "If not, ask whether the outputs are opposites.",
      "5 and 8 are neither equal nor opposites."
    ],
    explanation:"The outputs are neither the same nor opposites, so this pair is neither."
  },
  {
    id:"w1", concept:"whole_function", tag:"🧠 Explain It",
    title:"How much have we proved?",
    sub:"You know only that 2 → 7 and −2 → 7.",
    options:[
      "The whole function is definitely even.",
      "Only this pair shows even behaviour.",
      "The whole function is definitely odd.",
      "The function must be neither."
    ], answer:1,
    hints:[
      "One pair tells you what happened for that pair only.",
      "A whole function must follow the rule for every relevant opposite-input pair.",
      "One matching pair is evidence, not proof of the whole function."
    ],
    explanation:"Only this pair shows even behaviour. An unseen pair could still break the pattern."
  },
  {
    id:"z1", concept:"zero_odd", tag:"⭐ Mastery Check",
    title:"A function has f(0)=7.",
    sub:"What can you rule out immediately?",
    options:["Odd","Even","Neither","Nothing"], answer:0,
    hints:[
      "Ask what an odd function would require at input 0.",
      "The opposite of 0 is still 0.",
      "An odd function defined at 0 must have output 0."
    ],
    explanation:"It cannot be odd, because an odd function defined at 0 must satisfy f(0)=0."
  },
  {
    id:"z2", concept:"zero_odd", tag:"🧠 Explain It",
    title:"Why can’t an odd function have 0 → 5?",
    options:[
      "Odd functions only have negative outputs.",
      "Oddness would also require 0 → −5, giving one input two outputs.",
      "Because 5 is odd.",
      "Because 0 is even."
    ], answer:1,
    hints:[
      "Think about the opposite input to 0.",
      "−0 is still 0.",
      "If 0 → 5, odd behaviour would also demand 0 → −5."
    ],
    explanation:"That would give one input two outputs, so the only possible odd-function output at 0 is 0."
  },
  {
    id:"c1", concept:"coordinates", tag:"🔄 Same Idea, New Form",
    title:"Turn input-output into a graph point.",
    sub:"The function has −6 → 11.",
    options:["(−6, 11)","(11, −6)","(6, 11)","(−6, −11)"], answer:0,
    hints:[
      "Coordinates are written (input, output).",
      "The input is the x-coordinate.",
      "Use x=−6 and y=11."
    ],
    explanation:"−6 → 11 becomes the point (−6,11)."
  },
  {
    id:"g1", concept:"even_geometry", tag:"👀 Graph Detective",
    title:"An even function contains (−4,−3).",
    sub:"Which partner point must also exist?",
    visual:{type:"graph"},
    options:["(4,−3)","(−4,3)","(4,3)","(−3,4)"], answer:0,
    hints:[
      "Even means opposite inputs, same output.",
      "Change only the sign of x.",
      "(−4,−3) becomes (4,−3)."
    ],
    explanation:"Even behaviour pairs (x,y) with (−x,y), producing y-axis symmetry."
  },
  {
    id:"g2", concept:"even_geometry", tag:"🧠 Explain It",
    title:"Why does even behaviour create y-axis symmetry?",
    options:[
      "Because both coordinates change sign.",
      "Because x changes sign while y stays the same, placing points equally far from the y-axis at the same height.",
      "Because every output is positive.",
      "Because the graph must pass through the origin."
    ], answer:1,
    hints:[
      "Track x and y separately.",
      "Same output means the y-coordinate does not change.",
      "Opposite x-values lie equally far from the y-axis on opposite sides."
    ],
    explanation:"The x-value flips sign while y stays fixed, so the two points mirror across the y-axis."
  }
];

const state = {
  currentIndex:0,
  selected:null,
  xp:0,
  streak:0,
  hintLevel:0,
  mastery:{},
  rematches:[]
};

Object.keys(concepts).forEach(k=>{
  state.mastery[k]={attempts:0, correct:0, hints:0, wrong:0};
});

const $ = id => document.getElementById(id);

function renderVisual(q){
  const v=$("visual");
  v.innerHTML="";
  if(!q.visual) return;

  if(q.visual.type==="pair"){
    v.innerHTML = `
      <div class="pair">
        <div class="io">${q.visual.left}</div>
        <div class="arrow">↔</div>
        <div class="io">${q.visual.right}</div>
      </div>`;
  }

  if(q.visual.type==="graph"){
    v.innerHTML = `
      <div class="graphbox">
        <svg viewBox="0 0 420 280" width="100%" aria-label="Coordinate graph">
          <g stroke="#edf0f7" stroke-width="1">
            <path d="M42 10V270M84 10V270M126 10V270M168 10V270M210 10V270M252 10V270M294 10V270M336 10V270M378 10V270"/>
            <path d="M10 28H410M10 70H410M10 112H410M10 154H410M10 196H410M10 238H410"/>
          </g>
          <path d="M210 8V272M8 140H412" stroke="#8e96aa" stroke-width="2"/>
          <circle cx="42" cy="266" r="8" fill="#5b67f1"/>
          <text x="55" y="258" font-size="14" font-weight="800">(−4,−3)</text>
        </svg>
      </div>`;
  }
}

function renderQuestion(){
  if(state.currentIndex>=questions.length){
    showReport();
    return;
  }

  const q=questions[state.currentIndex];
  state.selected=null;
  state.hintLevel=0;

  $("roundTag").textContent=q.tag;
  $("questionTitle").textContent=q.title;
  $("questionSub").textContent=q.sub || "";
  renderVisual(q);

  const answers=$("answers");
  answers.innerHTML="";
  q.options.forEach((opt,i)=>{
    const btn=document.createElement("button");
    btn.className="answer";
    btn.textContent=opt;
    btn.addEventListener("click",()=>{
      [...answers.children].forEach(x=>x.classList.remove("selected"));
      btn.classList.add("selected");
      state.selected=i;
      $("checkBtn").disabled=false;
    });
    answers.appendChild(btn);
  });

  $("hintBox").classList.add("hidden");
  $("feedback").classList.add("hidden");
  $("feedback").classList.remove("good","bad");
  $("checkBtn").disabled=true;
  $("checkBtn").classList.remove("hidden");
  $("continueBtn").classList.add("hidden");

  updateHUD();
}

function updateHUD(){
  $("xp").textContent=state.xp;
  $("streak").textContent=state.streak;
  $("progressBar").style.width = `${(state.currentIndex/questions.length)*100}%`;
}

$("hintBtn").addEventListener("click",()=>{
  const q=questions[state.currentIndex];
  if(state.hintLevel<q.hints.length) state.hintLevel++;
  state.mastery[q.concept].hints++;
  $("hintBox").textContent=`Hint ${state.hintLevel}: ${q.hints[state.hintLevel-1]}`;
  $("hintBox").classList.remove("hidden");
});

$("checkBtn").addEventListener("click",()=>{
  const q=questions[state.currentIndex];
  const m=state.mastery[q.concept];
  m.attempts++;

  const buttons=[...$("answers").children];
  const correct=state.selected===q.answer;

  buttons[q.answer].classList.add("correct");

  if(correct){
    m.correct++;
    state.streak++;
    state.xp += Math.max(4,10-state.hintLevel*2);
    $("feedback").textContent=`Correct. ${q.explanation}`;
    $("feedback").classList.add("good");
  } else {
    m.wrong++;
    state.streak=0;
    buttons[state.selected].classList.add("wrong");
    state.rematches.push(q.concept);
    $("feedback").textContent=`Not quite. ${q.explanation}`;
    $("feedback").classList.add("bad");
  }

  $("feedback").classList.remove("hidden");
  $("checkBtn").classList.add("hidden");
  $("continueBtn").classList.remove("hidden");
  [...buttons].forEach(b=>b.disabled=true);
  updateHUD();
});

$("continueBtn").addEventListener("click",()=>{
  state.currentIndex++;
  renderQuestion();
});

function masteryStatus(m){
  if(m.attempts===0) return "🔁 Not tested";
  if(m.correct===m.attempts && m.hints===0) return "✅ Secure";
  if(m.correct>=1 && m.wrong<=1) return "🟡 Developing";
  return "🔁 Needs another look";
}

function showReport(){
  $("gameCard").classList.add("hidden");
  $("reportCard").classList.remove("hidden");
  $("progressBar").style.width="100%";

  $("reportSummary").textContent=
    `You earned ${state.xp} XP. The report separates independent success from concepts that needed hints or correction.`;

  const wrap=$("masteryReport");
  wrap.innerHTML="";
  Object.entries(concepts).forEach(([key,label])=>{
    const m=state.mastery[key];
    const div=document.createElement("div");
    div.className="report-item";
    div.innerHTML=`
      <b>${masteryStatus(m)} — ${label}</b>
      <span class="small">${m.attempts} attempt(s) · ${m.wrong} error(s) · ${m.hints} hint use(s)</span>`;
    wrap.appendChild(div);
  });
}

$("restartBtn").addEventListener("click",()=>{
  state.currentIndex=0;
  state.selected=null;
  state.xp=0;
  state.streak=0;
  state.hintLevel=0;
  state.rematches=[];
  Object.keys(state.mastery).forEach(k=>{
    state.mastery[k]={attempts:0, correct:0, hints:0, wrong:0};
  });
  $("reportCard").classList.add("hidden");
  $("gameCard").classList.remove("hidden");
  renderQuestion();
});

renderQuestion();
