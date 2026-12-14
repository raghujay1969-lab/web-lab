// JavaScript function used on the Home page
function welcomeMessage() {
  alert("Welcome to the Resume and Bio-data Website!");
}

// jQuery functions
$(document).ready(function () {
  // Change heading colour when the mouse moves over it
  $("h2").hover(
    function () {
      $(this).css("color", "#9b59b6");
    },
    function () {
      $(this).css("color", "#6a11cb");
    }
  );

  // Display current year in the footer
  $("#year").text(new Date().getFullYear());

  // Resume form: validate and display submitted information on the page
  $("#resumeForm").on("submit", function (event) {
    event.preventDefault();
    const phone = $("#phone").val().trim();
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Enter a valid 10-digit phone number.");
      return;
    }

    const fields = [
      ["Name", $("#name").val()],
      ["Email", $("#email").val()],
      ["Phone", phone],
      ["Career Objective", $("#objective").val()],
      ["Education", $("#education").val()],
      ["Technical Skills", $("#skills").val()],
      ["Projects", $("#projects").val()],
      ["Achievements", $("#achievements").val()]
    ];
    showResult("#resumeResult", "Resume Details Submitted!", fields);
  });

  // Bio-data form: display submitted information on the page
  $("#biodataForm").on("submit", function (event) {
    event.preventDefault();
    const fields = [
      ["Full Name", $("#bioName").val()],
      ["Date of Birth", $("#dob").val()],
      ["Gender", $("#gender").val()],
      ["Nationality", $("#nationality").val()],
      ["Address", $("#address").val()],
      ["Languages Known", $("#languages").val()],
      ["Hobbies", $("#hobbies").val()]
    ];
    showResult("#biodataResult", "Bio-data Submitted Successfully!", fields);
  });
});

function showResult(selector, heading, fields) {
  const result = $(selector).empty().prop("hidden", false);
  $("<h2>").text(heading).appendTo(result);
  fields.forEach(function (field) {
    $("<p>").append(
      $("<strong>").text(field[0] + ": "),
      document.createTextNode(field[1] || "Not provided")
    ).appendTo(result);
  });
  $("<button>").attr("type", "button").text("Print").on("click", function () {
    window.print();
  }).appendTo(result);
}
