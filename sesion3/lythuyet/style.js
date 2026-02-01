console.log("Hello");

// vòng lặp biết trước số lần lặp
// for (biến khởi tạo ; điều kiện ; cập nhật biến khởi tạo )
for (let i = 0, j = 0; i < 10 && j == 0; i++, j++) {
  console.log(`Hello lần thứ ${i}`);
}

// vòng lặp không biết trước số lần lặp
// while và do ... while
// while

let number = 0;
while (number <= 10) {
  if (number % 2 == 0) {
    console.log(` ${number} số chẵn`);
  }
}

let pass;
let count = 0;
while (pass != "123") {
  pass = prompt(`Nhập vào mật khẩu của bạn`);
  console.log(` Bạn đã nhập mật khẩu sai`);
  count++;
  if ((count = 3)) {
    break;
  }
}
if (count == 3) {
  console.log("Hết cứu");
} else {
  console.log("Bạn đã nhập đúng");
}

do {
  // code body
  // code bla bla
} while (count == 3);
