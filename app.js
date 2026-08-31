function demoSubmit(e) {
  e.preventDefault();
  var t = document.getElementById("toast");
  t.hidden = false;
  clearTimeout(window.__toast);
  window.__toast = setTimeout(function () {
    t.hidden = true;
  }, 4000);
}

document.getElementById("view").addEventListener("submit", demoSubmit);
document.getElementById("wait").addEventListener("submit", demoSubmit);
