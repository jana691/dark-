let btn = document.getElementById("toggleBtn");

let savedMode = localStorage.getItem("mode");

if (savedMode) {
  document.body.classList.add(savedMode);
} else {
  document.body.classList.add("light");
}


btn.onclick = function() {
  if (document.body.classList.contains("light")) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
    localStorage.setItem("mode", "dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
    localStorage.setItem("mode", "light");
  }
};