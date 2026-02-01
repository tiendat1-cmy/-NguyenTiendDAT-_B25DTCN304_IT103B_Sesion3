let solanthu = 0;
let matkhaudung = "admin123";

while (solanthu < 3) {
    let nhapMatkhau = prompt("Nhập mật khẩu");

    if (nhapMatkhau === matkhaudung) {
        console.log("Đăng nhập thành công");
        break;
    } else {
        solanthu++;
        console.log("Sai mật khẩu !");

        if (solanthu === 3) {
            console.log("Hệ thống bị khóa");

        }
    }
}


let chucnang;
while(true) {
    chucnang = prompt("Chọn chức năng:\n" +
        "1 - Nhập lô sách mới\n" +
        "2 - Vẽ sơ đồ kệ sách\n" +
        "3 - Thoát"
    );
    if (chucnang === "1"){
        let nhapSach = Number(prompt("Bạn muốn nhập bao nhiêu cuốn sách?"));
        let tongTien = 0;


        for(let i = 1 ; i <= nhapSach ; i++){
            let gia = Number(prompt("Nhập giá tiền cuốn sách:"));

            if (gia <= 0) {
                alert("giá không hợp lệ!");
                continue;
            }
            tongTien += gia;
        }
        alert("Tổng giá trị nhập kho đợt này là : " + (tongTien));

    } else if (chucnang === "2"){
        let soDo = "";

        for (let khu = 1; khu <= 3; khu++) {
            for (let ke = 1; ke <= 5; ke++) {

                if (khu === 2 && ke === 3) {
                    soDo += "Khu vực 2 - Kệ 3 (Đang sửa chữa)\n";
                    continue; 
                }

                soDo += "Khu vực " + khu + " - Kệ " + ke + "\n";
            }
        }

        console.log(soDo);
        alert("Đã in sơ đồ kệ sách ra console (F12 để xem).");


    } else if (chucnang === "3"){
        alert("Hẹn gặp lại ");
        break;
    } else {
        alert("Bạn đã nhập sai vui lòng nhập lại !");
    }
} 
