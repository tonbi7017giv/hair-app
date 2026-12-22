const button = document.querySelector("button");
button.addEventListener("click", function () {
  const selected = document.querySelector('input[name="hair-length"]:checked');

  if (selected) {
    console.log(selected.value);
  } else {
    console.log("選択してください");
  }
});
