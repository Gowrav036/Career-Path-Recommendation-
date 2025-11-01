document.getElementById("careerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const subject = document.getElementById("subject").value;
  const skill = parseInt(document.getElementById("skill").value);

  const interests = [];
  document.querySelectorAll('input[type="checkbox"]:checked').forEach((box) => {
    interests.push(box.value);
  });

  const career = suggestCareer(interests, subject, skill);
  document.getElementById("userName").textContent = name;
  document.getElementById("careerOutput").textContent = career.title;
  document.getElementById("careerDesc").textContent = career.description;

  document.getElementById("result").classList.remove("hidden");
});

function suggestCareer(interests, subject, skill) {
  if (interests.includes("Coding") && subject === "Math" && skill >= 6) {
    return {
      title: "Software Developer",
      description:
        "You have strong analytical and coding skills — perfect for creating software and web applications.",
    };
  } else if (interests.includes("Data") && subject === "Science") {
    return {
      title: "Data Scientist",
      description:
        "You love working with numbers and patterns — Data Science could be your path!",
    };
  } else if (interests.includes("Design")) {
    return {
      title: "UI/UX Designer",
      description:
        "Your creative side suits designing beautiful and user-friendly interfaces.",
    };
  } else if (interests.includes("Security")) {
    return {
      title: "Cybersecurity Analyst",
      description:
        "You have a sharp and cautious mindset — great for protecting digital systems.",
    };
  } else if (interests.includes("Writing") && subject === "English") {
    return {
      title: "Content Writer",
      description:
        "You express yourself well through words — a perfect fit for writing and media roles.",
    };
  } else {
    return {
      title: "General IT Professional",
      description:
        "Explore multiple paths — software, networking, or database management could fit your skillset.",
    };
  }
}
