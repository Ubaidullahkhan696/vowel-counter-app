const btn = document.getElementById("btn");
const area = document.querySelector("textarea");
const span = document.querySelector("span");

btn.addEventListener("click", () => {
  let counter = 0;
  const text = area.value;
  for (let i = 0; i < text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      counter++;
    }
    span.textContent = counter;
  }
});
