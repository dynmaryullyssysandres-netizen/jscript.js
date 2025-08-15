function getAnswer() {
  const question = document.getElementById("question").value.toLowerCase();
  let answer = "Sorry, I don't understand that yet.";

  if (question.includes("weather")) {
    answer = "Check the marine weather forecast before sailing!";
  } else if (question.includes("engine")) {
    answer = "Check oil levels and filters first.";
  } else if (question.includes("safety")) {
    answer = "Always wear your life jacket and do regular drills.";
  } else if (question.includes("wifi")) {
    answer = "Most ships use VSAT or Starlink now for internet.";
  } else if (question.includes("salary")) {
    answer = "Salary depends on your rank, company, and contract.";
  }

  document.getElementById("response").innerText = answer;
}
