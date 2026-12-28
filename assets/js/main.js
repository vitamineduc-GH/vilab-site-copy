/* ViLaB website V2 — navigation, dropdowns, member search */
(function () {
  "use strict";

  // ----- Mobile navigation -----
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ----- Dropdown menus (click to open; close on outside click / Escape) -----
  var dropdowns = document.querySelectorAll(".dropdown");
  dropdowns.forEach(function (dd) {
    var btn = dd.querySelector("button.nav-link");
    if (!btn) return;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var willOpen = !dd.classList.contains("open");
      dropdowns.forEach(function (o) { o.classList.remove("open"); });
      if (willOpen) dd.classList.add("open");
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  });
  document.addEventListener("click", function () {
    dropdowns.forEach(function (o) { o.classList.remove("open"); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      dropdowns.forEach(function (o) { o.classList.remove("open"); });
      if (nav) nav.classList.remove("open");
    }
  });

  // ----- Highlight current page in the navigation -----
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav > ul > li:not(.lang-menu) a[href]").forEach(function (a) {
    var target = a.getAttribute("href").split("#")[0];
    if (target === here) {
      a.classList.add("active");
      var parent = a.closest(".dropdown");
      if (parent) parent.querySelector("button.nav-link").classList.add("active");
    }
  });

  // ----- Member directory: search + counter -----
  var input = document.getElementById("member-search");
  var table = document.getElementById("member-table");
  if (input && table) {
    var rows = Array.prototype.slice.call(table.tBodies[0].rows);
    var count = document.getElementById("member-count");
    var empty = document.getElementById("member-empty");
    var total = rows.length;

    function normalize(s) {
      return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
    }
    rows.forEach(function (r) { r.dataset.q = normalize(r.textContent); });

    function filter() {
      var q = normalize(input.value.trim());
      var shown = 0;
      rows.forEach(function (r) {
        var hit = !q || r.dataset.q.indexOf(q) !== -1;
        r.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      if (count) count.textContent = q ? shown + " / " + total + " thành viên" : total + " thành viên";
      if (empty) empty.style.display = shown ? "none" : "block";
    }
    input.addEventListener("input", filter);
    filter();
  }
})();
