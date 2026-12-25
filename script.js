const button = document.querySelector("button");
button.addEventListener("click", function () {
  const selected = document.querySelector('input[name="hair-length"]:checked');

  if (selected) {
    document.getElementById("result").textContent =
      "選択した希望を受け付けました";
    if (selected.value === "long") {
      document.getElementById("app").style.display = "none";
      document.getElementById("app2").style.display = "block";
    }
  } else {
    document.getElementById("result").textContent =
      "髪の長さを選択してください";
  }
});
