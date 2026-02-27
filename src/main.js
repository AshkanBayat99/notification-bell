const btnEL = document.getElementById("btn");
const numberBtnEL = document.getElementById("number-btn");
const dropDown = document.getElementById("dropdown");
const markReadEl = document.getElementById("markRead");
const notificationsListEl = document.getElementById("notificationsList");
const item1El = document.getElementById("item1");
const item2El = document.getElementById("item2");
const item3El = document.getElementById("item3");

let badge;

btn.addEventListener("click", () => {
  dropDown.classList.toggle("notif-items");
});

markReadEl.addEventListener("click", () => {
  item1El.classList.remove("border-blue");
  item2El.classList.remove("border-blue");
  item3El.classList.remove("border-blue");
  numberBtnEL.classList.add("!hidden");
});

item1El.addEventListener("click", () => {
  item1El.classList.remove("border-blue");
  badge = numberBtnEL.innerText;
  if (badge != 0) {
    badge--;
    numberBtnEL.innerText = badge;
    if (badge === 0) {
      numberBtnEL.innerText = "";
    }
  }
});

item2El.addEventListener("click", () => {
  item2El.classList.remove("border-blue");
  badge = numberBtnEL.innerText;
  if (badge != 0) {
    badge--;
    numberBtnEL.innerText = badge;
    if (badge === 0) {
      numberBtnEL.innerText = "";
    }
  }
});

item3El.addEventListener("click", () => {
  item3El.classList.remove("border-blue");
  badge = numberBtnEL.innerText;
  if (badge != 0) {
    badge--;
    numberBtnEL.innerText = badge;
    if (badge === 0) {
      numberBtnEL.innerText = "";
    }
  }
});
