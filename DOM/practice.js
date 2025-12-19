// let h2 = document.querySelector("h2");
// let input = document.querySelector("input");

// input.addEventListener("input", function () {
//   console.dir(input.value);
//   h2.innerText = input.value;
// });

let form = document.querySelector("form");
form.addEventListener("submit", function (event) {
  event.preventDefault();

  let user = document.querySelector("#user");
  console.log(user.value);
});
