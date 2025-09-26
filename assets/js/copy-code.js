// assets/js/copy-code.js
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("pre > code").forEach(function (codeBlock) {
    const pre = codeBlock.parentNode;

    // Create copy button
    const button = document.createElement("button");
    button.className = "copy-btn";
    button.type = "button";
    button.setAttribute("aria-label", "Copy code");
    button.innerText = "Copy";

    // Copy handler uses innerText so we don't touch innerHTML (preserves syntax spans)
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(codeBlock.innerText);
        button.innerText = "Copied!";
        setTimeout(() => (button.innerText = "Copy"), 1600);
      } catch (err) {
        console.error("Copy failed", err);
        button.innerText = "Failed";
        setTimeout(() => (button.innerText = "Copy"), 1600);
      }
    });

    // ensure pre is relatively positioned so button can sit on top
    pre.style.position = pre.style.position || "relative";
    pre.appendChild(button);
  });
});
