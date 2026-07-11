// /**
//  * Third Year Academic Timeline System Definition
//  */
// const ACADEMIC_TIMELINE = {
//     start: new Date("2026-06-17"),
//     end: new Date("2027-06-14"),
//     milestones: [
//         // Semester 1
//         { id: "s1_start", name: "Class Work Starts (Sem 1)", date: new Date("2026-06-17"), sem: 1 },
//         { id: "s1_mid1", name: "First Mid Term Exam", date: new Date("2026-08-17"), sem: 1 },
//         { id: "s1_dasara", name: "Dasara Holidays", date: new Date("2026-10-15"), sem: 1 },
//         { id: "s1_last_day", name: "Last Instruction Day", date: new Date("2026-10-24"), sem: 1 },
//         { id: "s1_mid2", name: "Second Mid Term Exam", date: new Date("2026-10-26"), sem: 1 },
//         { id: "s1_prep", name: "Preparation Holidays", date: new Date("2026-11-02"), sem: 1 },
//         { id: "s1_exams", name: "Semester End Exams Start", date: new Date("2026-11-11"), sem: 1 },
        
//         // Semester 2
//         { id: "s2_start", name: "Class Work Starts (Sem 2)", date: new Date("2026-11-30"), sem: 2 },
//         { id: "s2_pongal", name: "Pongal Holidays", date: new Date("2027-01-11"), sem: 2 },
//         { id: "s2_mid1", name: "First Mid Term Exam", date: new Date("2027-02-01"), sem: 2 },
//         { id: "s2_last_day", name: "Last Instruction Day", date: new Date("2027-04-03"), sem: 2 },
//         { id: "s2_mid2", name: "Second Mid Term Exam", date: new Date("2027-04-05"), sem: 2 },
//         { id: "s2_prep", name: "Preparation Holidays", date: new Date("2027-04-14"), sem: 2 },
//         { id: "s2_exams", name: "Semester End Exams Start", date: new Date("2027-04-21"), sem: 2 },
//         { id: "s2_intern", name: "Internship Starts", date: new Date("2027-05-10"), sem: 2 },
//         { id: "s3_next_year", name: "Next Academic Year Starts", date: new Date("2027-06-14"), sem: 2 }
//     ]
// };

// const MOTIVATIONAL_QUOTES = [
//     "One day closer to GATE AIR 1. Lock in.",
//     "Consistency beats intensity. Keep the square green.",
//     "Win today's battle. The future depends on it.",
//     "RVR & JC corridors wait for leaders. Execute your daily plan.",
//     "Great engineering isn't built overnight. Brick by brick.",
//     "Your future self is tracking your dedication right now.",
//     "Focus on execution, results will take care of themselves."
// ];

// // Local state elements
// let checkedDays = JSON.parse(localStorage.getItem('academic_tracker_checked')) || [];
// const today = new Date(); // Automatically tracks standard system date

// document.addEventListener("DOMContentLoaded", () => {
//     initDashboard();
//     renderMatrix();
//     renderMilestones();
//     renderTimeline();
//     setupDailyQuote();
//     calculateStreaksAndStatistics();
// });

// /**
//  * Calculations for top header metadata
//  */
// function initDashboard() {
//     const totalDays = Math.ceil((ACADEMIC_TIMELINE.end - ACADEMIC_TIMELINE.start) / (1000 * 60 * 60 * 24));
    
//     let daysCompleted = Math.ceil((today - ACADEMIC_TIMELINE.start) / (1000 * 60 * 60 * 24));
//     daysCompleted = Math.max(0, Math.min(daysCompleted, totalDays)); // bounding boundaries
    
//     let daysRemaining = totalDays - daysCompleted;
//     let completionPercentage = Math.round((daysCompleted / totalDays) * 100);

//     // Populate text fields
//     document.getElementById("current-date-display").innerHTML = `<i class="fa-regular fa-calendar"></i> Today: ${today.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`;
//     document.getElementById("header-days-done").innerText = daysCompleted;
//     document.getElementById("header-days-left").innerText = daysRemaining;
//     document.getElementById("overall-progress-percent").innerText = `${completionPercentage}%`;

//     // Process Radial Graph Ring Calculation
//     const circle = document.getElementById("overall-progress-circle");
//     const radius = circle.r.baseVal.value;
//     const circumference = radius * 2 * Math.PI;
//     circle.style.strokeDasharray = `${circumference} ${circumference}`;
    
//     const offset = circumference - (completionPercentage / 100) * circumference;
//     circle.style.strokeDashoffset = offset;
// }

// /**
//  * Builds the customized GitHub-inspired matrix grid maps
//  */
// function renderMatrix() {
//     const container = document.getElementById("daily-matrix");
//     container.innerHTML = "";

//     let loopDate = new Date(ACADEMIC_TIMELINE.start);
    
//     while(loopDate <= ACADEMIC_TIMELINE.end) {
//         const dateStr = loopDate.toISOString().split('T')[0];
//         const displayStr = loopDate.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
        
//         const box = document.createElement("div");
//         box.classList.add("day-box");
//         box.setAttribute("data-date", displayStr);
//         box.setAttribute("data-iso", dateStr);

//         // Calculate relational state rulesets
//         const comparisonDate = new Date(loopDate).setHours(0,0,0,0);
//         const comparisonToday = new Date(today).setHours(0,0,0,0);

//         if (comparisonDate > comparisonToday) {
//             box.classList.add("locked");
//         } else if (comparisonDate === comparisonToday) {
//             box.classList.add("active-glow");
//             if(checkedDays.includes(dateStr)) box.classList.add("checked");
//             box.addEventListener("click", () => toggleDay(dateStr));
//         } else {
//             box.classList.add("blank");
//             if(checkedDays.includes(dateStr)) {
//                 box.classList.add("checked");
//                 box.innerHTML = '<i class="fa-solid fa-check"></i>';
//             }
//             box.addEventListener("click", () => toggleDay(dateStr));
//         }

//         container.appendChild(box);
//         loopDate.setDate(loopDate.getDate() + 1);
//     }
// }

// /**
//  * Toggle checked/unchecked metrics via interactions
//  */
// function toggleDay(dateStr) {
//     const targetDate = new Date(dateStr);
//     if (targetDate > today) return; // Prevent unlocking future days

//     if(checkedDays.includes(dateStr)) {
//         checkedDays = checkedDays.filter(d => d !== dateStr);
//     } else {
//         checkedDays.push(dateStr);
//         triggerMilestoneConfetti();
//     }
    
//     localStorage.setItem('academic_tracker_checked', JSON.stringify(checkedDays));
//     renderMatrix();
//     calculateStreaksAndStatistics();
// }

// /**
//  * Standard dynamic event countdown generation engine
//  */
// function renderMilestones() {
//     const sem1Container = document.getElementById("sem1-cards-container");
//     const sem2Container = document.getElementById("sem2-cards-container");
    
//     sem1Container.innerHTML = "";
//     sem2Container.innerHTML = "";

//     ACADEMIC_TIMELINE.milestones.forEach(milestone => {
//         const timeDiff = milestone.date - today;
//         const daysDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
//         const isDone = new Date(today).setHours(0,0,0,0) >= new Date(milestone.date).setHours(0,0,0,0);

//         const card = document.createElement("div");
//         card.className = `milestone-card ${isDone ? 'card-done' : ''}`;

//         card.innerHTML = `
//             <div class="card-top">
//                 <h4>${milestone.name}</h4>
//                 <span class="status-indicator ${isDone ? 'done' : 'pending'}">
//                     ${isDone ? '<i class="fa-solid fa-circle-check"></i> Passed' : 'Upcoming'}
//                 </span>
//             </div>
//             <p class="card-date"><i class="fa-regular fa-clock"></i> ${milestone.date.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric'})}</p>
//             <p class="card-countdown ${isDone ? 'done-text' : 'pending-text'}">
//                 ${isDone ? 'Completed ✓' : `<i class="fa-solid fa-hourglass-half"></i> ${daysDiff} days remaining`}
//             </p>
//         `;

//         if(milestone.sem === 1) sem1Container.appendChild(card);
//         else sem2Container.appendChild(card);
//     });
// }

// /**
//  * Renders Right Hand Dynamic Map Nodes
//  */
// function renderTimeline() {
//     const container = document.getElementById("vertical-timeline-container");
//     container.innerHTML = "";

//     // Key structural checkpoints filter logic
//     const highLevelNodes = ACADEMIC_TIMELINE.milestones.filter(m => 
//         m.id.includes("start") || m.id.includes("mid") || m.id.includes("exams") || m.id.includes("intern") || m.id.includes("next_year")
//     );

//     highLevelNodes.forEach(node => {
//         const timelineNode = document.createElement("div");
//         const isDone = new Date(today).setHours(0,0,0,0) > new Date(node.date).setHours(0,0,0,0);
//         const isActive = new Date(today).setHours(0,0,0,0) === new Date(node.date).setHours(0,0,0,0);

//         timelineNode.className = `timeline-node ${isDone ? 'node-done' : ''} ${isActive ? 'node-active' : ''}`;
//         timelineNode.innerHTML = `
//             <div class="node-title">${node.name}</div>
//             <div class="node-time">${node.date.toLocaleDateString('en-IN', {month: 'short', year: 'numeric'})}</div>
//         `;
//         container.appendChild(timelineNode);
//     });
// }

// /**
//  * Handles index selection rotation mapping daily
//  */
// function setupDailyQuote() {
//     const index = Math.abs(Math.floor(today.getDate() % MOTIVATIONAL_QUOTES.length));
//     document.getElementById("dynamic-quote").innerText = `"${MOTIVATIONAL_QUOTES[index]}"`;
// }

// /**
//  * Evaluates core statistical data calculations
//  */
// function calculateStreaksAndStatistics() {
//     const totalDays = Math.ceil((ACADEMIC_TIMELINE.end - ACADEMIC_TIMELINE.start) / (1000 * 60 * 60 * 24));
//     let daysPast = Math.ceil((today - ACADEMIC_TIMELINE.start) / (1000 * 60 * 60 * 24));
//     daysPast = Math.max(1, Math.min(daysPast, totalDays));

//     // 1. Days studied matching input
//     document.getElementById("stat-days-studied").innerText = checkedDays.length;

//     // 2. Consistency calculations based on structural past matrix footprint
//     const consistencyScore = Math.round((checkedDays.length / daysPast) * 100);
//     document.getElementById("stat-consistency").innerText = `${consistencyScore || 0}%`;

//     // 3. Streak Engine Pipeline computations
//     let currentStreak = 0;
//     let longestStreak = 0;
//     let temporaryStreak = 0;

//     let checkDate = new Date(ACADEMIC_TIMELINE.start);
//     const sortedChecked = [...checkedDays].sort();

//     while(checkDate <= today) {
//         const checkStr = checkDate.toISOString().split('T')[0];
        
//         if(sortedChecked.includes(checkStr)) {
//             temporaryStreak++;
//             if(temporaryStreak > longestStreak) longestStreak = temporaryStreak;
//         } else {
//             // Only drop streak calculations if processing completely passed records 
//             if(checkDate.setHours(0,0,0,0) !== new Date(today).setHours(0,0,0,0)) {
//                 temporaryStreak = 0;
//             }
//         }
//         checkDate.setDate(checkDate.getDate() + 1);
//     }
    
//     // Set active values
//     currentStreak = temporaryStreak;
//     document.getElementById("stat-current-streak").innerText = currentStreak;
//     document.getElementById("stat-longest-streak").innerText = longestStreak;
    
//     // Also inject calculated dynamic percentage safely into card
//     document.getElementById("stat-pink") ? document.getElementById("stat-pink").innerText = `${consistencyScore}%` : null;
// }

// /**
//  * Light performance optimized Canvas Confetti System engine 
//  */
// function triggerMilestoneConfetti() {
//     const canvas = document.getElementById("confetti-canvas");
//     const ctx = canvas.getContext("2d");
//     canvas.width = window.innerWidth;
//     canvas.height = window.innerHeight;

//     let particles = [];
//     const colors = ["#00f2fe", "#4facfe", "#9d4edd", "#f72585", "#06d6a0"];

//     for (let i = 0; i < 60; i++) {
//         particles.push({
//             x: canvas.width / 2,
//             y: canvas.height / 2,
//             radius: Math.random() * 4 + 2,
//             color: colors[Math.floor(Math.random() * colors.length)],
//             vx: (Math.random() - 0.5) * 10,
//             vy: (Math.random() - 0.5) * 10 - 5,
//             gravity: 0.25,
//             opacity: 1
//         });
//     }

//     function update() {
//         ctx.clearRect(0, 0, canvas.width, canvas.height);
//         let alive = false;

//         particles.forEach(p => {
//             p.x += p.vx;
//             p.y += p.vy;
//             p.vy += p.gravity;
//             p.opacity -= 0.02;

//             if (p.opacity > 0) {
//                 alive = true;
//                 ctx.beginPath();
//                 ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
//                 ctx.fillStyle = p.color;
//                 ctx.globalAlpha = p.opacity;
//                 ctx.fill();
//             }
//         });

//         if (alive) {
//             requestAnimationFrame(update);
//         } else {
//             ctx.clearRect(0, 0, canvas.width, canvas.height);
//         }
//     }
//     update();
// }
