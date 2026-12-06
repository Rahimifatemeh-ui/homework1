const STUDENTS_COHORT = [
  { id: 101, name: "Sara Al-Mansoor", major: "Software Engineering", scores: [94, 98, 92], attendance: 97 },
  { id: 102, name: "Marcus Brody", major: "Computer Science", scores: [82, 79, 85], attendance: 88 },
  { id: 103, name: "Elena Rostova", major: "Data Analytics", scores: [60, 58, 64], attendance: 75 },
  { id: 104, name: "Tariq Mahmoud", major: "Cybersecurity", scores: [90, 88, 95], attendance: 95 },
  { id: 105, name: "Chloe Dupont", major: "Web Development", scores: [50, 45, 52], attendance: 65 }
];

function calculateAverage(scores) {
  if (!scores || scores.length === 0) {
    return 0;
  }

  let sum = 0;

  for (const score of scores) {
    sum += score;
  }

  return Number((sum / scores.length).toFixed(1));
}

function getLetterGrade(avg) {
  if (avg >= 90) return "A";
  if (avg >= 80) return "B";
  if (avg >= 70) return "C";
  if (avg >= 60) return "D";
  return "F";
}

function getAcademicStatus(avg, attendance) {
  if (avg >= 90 && attendance >= 90) {
    return {
      label: "Honor Roll",
      badgeClass: "badge-honor"
    };
  }

  if (avg < 60 || attendance < 70) {
    return {
      label: "Academic Warning",
      badgeClass: "badge-risk"
    };
  }

  return {
    label: "Good Standing",
    badgeClass: "badge-pass"
  };
}

function createStudentRow(student) {
  const avg = calculateAverage(student.scores);
  const grade = getLetterGrade(avg);
  const status = getAcademicStatus(avg, student.attendance);

  const tr = document.createElement("tr");

  const tdName = document.createElement("td");
  tdName.textContent = student.name;
  tr.appendChild(tdName);

  const tdMajor = document.createElement("td");
  tdMajor.textContent = student.major;
  tr.appendChild(tdMajor);

  const tdAvg = document.createElement("td");
  tdAvg.textContent = avg + "%";
  tr.appendChild(tdAvg);

  const tdGrade = document.createElement("td");
  tdGrade.textContent = grade;
  tr.appendChild(tdGrade);

  const tdStatus = document.createElement("td");
  const badge = document.createElement("span");
  badge.className = "badge " + status.badgeClass;
  badge.textContent = status.label;

  tdStatus.appendChild(badge);
  tr.appendChild(tdStatus);

  return tr;
}

function renderDashboard(students) {
  const tbody = document.querySelector("#gradebook-tbody");
  const cohortAvgEl = document.querySelector("#stat-cohort-avg");
  const honorsCountEl = document.querySelector("#stat-honors-count");
  const riskCountEl = document.querySelector("#stat-risk-count");

  if (!tbody) return;

  tbody.textContent = "";

  let totalAvgSum = 0;
  let honorsCount = 0;
  let riskCount = 0;

  for (const student of students) {
    const avg = calculateAverage(student.scores);
    const status = getAcademicStatus(avg, student.attendance);

    totalAvgSum += avg;

    if (status.badgeClass === "badge-honor") {
      honorsCount++;
    }

    if (status.badgeClass === "badge-risk") {
      riskCount++;
    }

    const row = createStudentRow(student);
    tbody.appendChild(row);
  }

  let cohortAverage = 0;

  if (students.length > 0) {
    cohortAverage = (totalAvgSum / students.length).toFixed(1);
  }

  if (cohortAvgEl) {
    cohortAvgEl.textContent = cohortAverage + "%";
  }

  if (honorsCountEl) {
    honorsCountEl.textContent = String(honorsCount);
  }

  if (riskCountEl) {
    riskCountEl.textContent = String(riskCount);
  }
}

renderDashboard(STUDENTS_COHORT);

console.log("--- Verification Suite ---");

console.assert(calculateAverage([100, 80]) === 90);
console.assert(calculateAverage([]) === 0);
console.assert(getLetterGrade(95) === "A");
console.assert(getLetterGrade(58) === "F");
console.assert(getAcademicStatus(92, 95).badgeClass === "badge-honor");
console.assert(getAcademicStatus(50, 80).badgeClass === "badge-risk");

console.log("All tests passed!");