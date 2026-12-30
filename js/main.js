/* ===== 喻在行的个人简历作品集 · 交互脚本 ===== */
(function () {
  "use strict";

  /* 移动端菜单开关 */
  var navToggle = document.getElementById("navToggle");
  var nav = document.getElementById("nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // 点击导航链接后收起菜单
    nav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 导航当前区块高亮 */
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll(".nav-link");
  var header = document.getElementById("siteHeader");
  var headerOffset = header ? header.offsetHeight : 0;

  function onScroll() {
    var scrollPos = window.scrollY + headerOffset + 40;
    var currentId = "";
    sections.forEach(function (section) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + currentId
      );
    });

    /* 返回顶部按钮显隐 */
    var backTop = document.getElementById("backTop");
    if (backTop) {
      backTop.classList.toggle("show", window.scrollY > 500);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 返回顶部 */
  var backTop = document.getElementById("backTop");
  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 滚动浮现动效 */
  var revealEls = document.querySelectorAll(".card, .skill-card, .project-card");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();
