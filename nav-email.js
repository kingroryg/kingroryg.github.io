// Copies the address when the Email tab is clicked. Without JavaScript or
// clipboard access, the link still opens the visitor's mail app.
(function () {
  var link = document.querySelector(".copy-email");
  if (!link || !navigator.clipboard) return;

  var email = link.getAttribute("href").replace("mailto:", "");
  var hint = email + " (click to copy)";
  var timer;

  var status = document.createElement("span");
  status.className = "copy-email-status";
  status.setAttribute("role", "status");
  document.body.appendChild(status);

  link.dataset.tip = hint;

  link.addEventListener("click", function (event) {
    event.preventDefault();
    navigator.clipboard.writeText(email).then(function () {
      link.dataset.tip = "Copied!";
      link.classList.add("copied");
      status.textContent = "Email address copied";
      clearTimeout(timer);
      timer = setTimeout(function () {
        link.dataset.tip = hint;
        link.classList.remove("copied");
        status.textContent = "";
      }, 1600);
    }, function () {
      window.location.href = link.href;
    });
  });
})();
