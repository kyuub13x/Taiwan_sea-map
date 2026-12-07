function drawStars(el){
  var r = parseFloat(el.getAttribute("data-rating"));
  if (isNaN(r)) { el.textContent = "待確認"; return; }
  var full = Math.round(r), s = "";
  for (var i = 0; i < 5; i++) s += i < full ? "★" : "☆";
  el.textContent = s + " " + r.toFixed(1);
}
document.querySelectorAll(".stars").forEach(drawStars);
(function () {
  var filters = document.getElementById("filters");
  var cards = document.getElementById("cards");
  if (!filters || !cards || typeof PAGES === "undefined") return;
  var current = "all";
  function render() {
    cards.innerHTML = "";
    PAGES.filter(function (p) { return current === "all" || p.category === current; })
      .forEach(function (p) {
        var a = document.createElement("a");
        a.className = "card";
        a.href = p.file;
        a.innerHTML = '<span class="tag"></span><h2></h2><div class="rate"><span class="stars"></span><small></small></div><p></p>';
        a.querySelector(".tag").textContent = CATEGORIES[p.category] + " · " + p.region;
        a.querySelector("h2").textContent = p.title;
        var st = a.querySelector(".stars");
        if (p.rating !== null) st.setAttribute("data-rating", p.rating);
        drawStars(st);
        a.querySelector("small").textContent = p.rating !== null
          ? " Google Maps · " + p.reviews.toLocaleString() + " 則 · " + p.ratingDate
          : " Google Maps 評分待確認";
        a.querySelector("p").textContent = p.summary;
        cards.appendChild(a);
      });
  }
  function makeBtn(key, label) {
    var b = document.createElement("button");
    b.textContent = label;
    b.onclick = function () {
      current = key;
      Array.prototype.forEach.call(filters.children, function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      render();
    };
    if (key === "all") b.classList.add("active");
    filters.appendChild(b);
  }
  makeBtn("all", "全部");
  Object.keys(CATEGORIES).forEach(function (k) { makeBtn(k, CATEGORIES[k]); });
  render();
})();
