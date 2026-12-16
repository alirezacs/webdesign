const textInput = document.getElementById("textInput");
const addBtn = document.getElementById("addBtn");
const textList = document.getElementById("textList");
const counter = document.getElementById("counter");
const emptyMessage = document.getElementById("emptyMessage");

// دریافت متن‌های ذخیره‌شده
let texts = JSON.parse(localStorage.getItem("myTexts")) || [];

// ذخیره متن‌ها
function saveTexts() {
  localStorage.setItem("myTexts", JSON.stringify(texts));
}

// نمایش متن‌ها
function renderTexts() {
  textList.innerHTML = "";

  counter.textContent = `${texts.length.toLocaleString("fa-IR")} متن`;

  emptyMessage.style.display =
    texts.length === 0 ? "block" : "none";

  texts.forEach((text, index) => {
    const item = document.createElement("div");
    item.className = "text-item";

    const content = document.createElement("p");
    content.className = "text-content";
    content.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑 حذف";

    deleteBtn.addEventListener("click", () => {
      deleteText(index);
    });

    item.appendChild(content);
    item.appendChild(deleteBtn);

    textList.appendChild(item);
  });
}

// افزودن متن
function addText() {
  const value = textInput.value.trim();

  if (value === "") {
    alert("لطفاً ابتدا یک متن بنویس!");
    return;
  }

  texts.unshift(value);

  saveTexts();
  renderTexts();

  textInput.value = "";
  textInput.focus();
}

// حذف متن
function deleteText(index) {
  texts.splice(index, 1);

  saveTexts();
  renderTexts();
}

// کلیک روی دکمه افزودن
addBtn.addEventListener("click", addText);

// افزودن با کلیدهای Ctrl + Enter
textInput.addEventListener("keydown", (event) => {
  if (event.ctrlKey && event.key === "Enter") {
    addText();
  }
});

// نمایش اولیه
renderTexts();