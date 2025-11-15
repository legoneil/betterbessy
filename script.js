// Load JSON file
function loadJSON(path) {
  return fetch(path).then(function(res) {
    return res.json();
  });
}

// Color grades
function gradeColor(gradeStr) {
  var grade = parseInt(gradeStr);
  if (grade >= 93) return "green";
  if (grade <= 92) return "orange";
  return "red";
}

// Render courses and grades
function renderCourses(data) {
  var container = document.getElementById("courses");
  container.innerHTML = data.courses
    .map(function(c) {
      return '<div class="card">' +
        '<h3>' + c.title + '</h3>' +
        '<p>' + c.section + '</p>' +
        '<p>Grade: <span class="grade" style="color:' + gradeColor(c.grade) + '">' + c.grade + '</span></p>' +
      '</div>';
    })
    .join("");
}

// Load and render the courses
loadJSON("mock_my_courses.json").then(renderCourses);
