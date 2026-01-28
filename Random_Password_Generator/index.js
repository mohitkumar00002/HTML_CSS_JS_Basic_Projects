const input = document.querySelector('.input');
const copy = document.querySelector('.fa-copy');
const generate = document.querySelector('.btn');
const alertContainer1 = document.querySelector('.alertContainer1');
const alertContainer2 = document.querySelector('.alertContainer2')

generate.addEventListener("click", generatePassword);
copy.addEventListener("click", copyPassword);

function generatePassword(){
  const characters = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ@#$";
  const passLength = 8;
  let password = "";

  for(let i=0;i<passLength;i++){
    const randomNum = Math.floor(Math.random() * characters.length);
    password += characters.charAt(randomNum);
  }
  input.value = password;
}

function copyPassword() {
  if (input.value === ""){
    alertContainer1.classList.add("active");

  setTimeout(() => {
    alertContainer1.classList.remove("active");
  }, 2000);
  return;
  } 

  navigator.clipboard.writeText(input.value);

  alertContainer2.classList.add("active");

  setTimeout(() => {
    alertContainer2.classList.remove("active");
  }, 2000);
}
