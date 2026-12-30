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
    if (selected.value === "short") {
      document.getElementById("app").style.display = "none";
      document.getElementById("app3").style.display = "block";
    }
  } else {
    document.getElementById("result").textContent =
      "髪の長さを選択してください";
  }
});

// app3 の「次へ」ボタンを押したとき、「希望のヘアスタイルを文章で伝える」が選ばれていれば入力フォームへ進む処理
const methodButton = document.querySelector("#app3 button");

methodButton.addEventListener("click", function () {
  const selectedMethod = document.querySelector(
    'input[name="how-order"]:checked',
  );

  if (selectedMethod && selectedMethod.value === "words") {
    document.getElementById("app3").style.display = "none";
    document.getElementById("form-action").style.display = "block";

  } else if(selectedMethod && selectedMethod.value === "choice") {
    document.getElementById("app3").style.display = "none";
    document.getElementById("pic-choice").style.display = "block";
  } else {
    document.getElementById("result2").textContent =
    "どちらか選択してください";
  }
});

// フォーム送信時、入力された文章を確認画面へ表示する処理
const form = document.querySelector("#form-action form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const orderText = document.getElementById("hair-order").value;
  const sendCheck = document.getElementById("send-check");

  sendCheck.textContent = orderText;

  document.getElementById("form-action").style.display = "none";
  document.getElementById("confirm").style.display = "block";
});
