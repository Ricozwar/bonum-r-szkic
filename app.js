function demoSubmit(e) {
  e.preventDefault();
  var t = document.getElementById("toast");
  t.hidden = false;
  clearTimeout(window.__toast);
  window.__toast = setTimeout(function () {
    t.hidden = true;
  }, 4200);
}

document.getElementById("view").addEventListener("submit", demoSubmit);
document.getElementById("wait").addEventListener("submit", demoSubmit);

var slides = document.querySelectorAll(".hero-slides img");
var slideI = 0;
if (slides.length > 1) {
  setInterval(function () {
    slides[slideI].classList.remove("is-on");
    slideI = (slideI + 1) % slides.length;
    slides[slideI].classList.add("is-on");
  }, 5200);
}

document.querySelectorAll(".unit").forEach(function (unit) {
  unit.querySelectorAll(".unit-thumbs button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var shot = btn.getAttribute("data-shot");
      unit.querySelectorAll(".unit-thumbs button").forEach(function (b) {
        b.classList.toggle("is-on", b === btn);
      });
      unit.querySelectorAll(".unit-photo").forEach(function (img) {
        img.classList.toggle("is-on", img.getAttribute("data-shot") === shot);
      });
    });
  });
});

document.querySelectorAll("[data-pick]").forEach(function (a) {
  a.addEventListener("click", function () {
    var sel = document.getElementById("lokalSelect");
    if (sel) sel.value = a.getAttribute("data-pick");
  });
});

var wantCredit = document.getElementById("wantCredit");
if (wantCredit) {
  wantCredit.addEventListener("click", function () {
    var c = document.querySelector('input[name="kredyt"]');
    if (c) c.checked = true;
  });
}

var video = document.getElementById("tourVideo");
var playBtn = document.getElementById("playTour");
if (video && playBtn) {
  playBtn.addEventListener("click", function () {
    playBtn.classList.add("is-off");
    video.play();
  });
  video.addEventListener("play", function () {
    playBtn.classList.add("is-off");
  });
  video.addEventListener("pause", function () {
    if (video.currentTime > 0 && !video.ended) playBtn.classList.remove("is-off");
  });
  video.addEventListener("ended", function () {
    playBtn.classList.remove("is-off");
  });
}

var box = document.getElementById("lightbox");
var boxImg = box.querySelector("img");
document.querySelectorAll(".gal-item").forEach(function (btn) {
  btn.addEventListener("click", function () {
    boxImg.src = btn.getAttribute("data-full");
    boxImg.alt = (btn.querySelector("img") && btn.querySelector("img").alt) || "";
    box.hidden = false;
  });
});
box.querySelector(".lightbox-close").addEventListener("click", function () {
  box.hidden = true;
  boxImg.src = "";
});
box.addEventListener("click", function (e) {
  if (e.target === box) {
    box.hidden = true;
    boxImg.src = "";
  }
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    box.hidden = true;
    boxImg.src = "";
  }
});
