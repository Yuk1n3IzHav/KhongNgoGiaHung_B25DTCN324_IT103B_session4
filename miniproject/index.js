const correctUsername = "admin";
const correctPassword = "12345";

let attempts = 0;
let isLogin = false;

while (attempts < 3) {
    let username = prompt("Nhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");

    if (username !== correctUsername && password !== correctPassword) {
        attempts++;
        alert("Sai cả tài khoản và mật khẩu! Bạn còn " + (3 - attempts) + " lượt.");
    } else if (username !== correctUsername) {
        attempts++;
        alert("Sai tài khoản! Bạn còn " + (3 - attempts) + " lượt.");
    } else if (password !== correctPassword) {
        attempts++;
        alert("Sai mật khẩu! Bạn còn " + (3 - attempts) + " lượt.");
    } else {
        alert("Đăng nhập thành công!");
        isLogin = true;
        break;
    }
}

if (!isLogin) {
    alert("Tài khoản đã bị khóa");
} else {
    let choice;
    do {
        choice = +prompt('Chọn chức năng\n1. Phân loại mã số sách (Số nguyên chẵn/lẻ).\n2. Thiết kế bản đồ kho sách (Dạng lưới).\n3. Dự toán phí bảo trì sách theo năm.\n4. Tìm mã số sách may mắn (Số nguyên tố/Số đặc biệt).\n5. Thoát.');

        switch (choice) {
            case 1:
                let total = 0;
                let evenCount = 0;
                let oddCount = 0;

                while (true) {
                    let code = +prompt("Nhập mã số sách (số nguyên, nhập 0 để kết thúc):");

                    if (code < 0 || !Number.isInteger(code)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }

                    if (code === 0) {
                        break;
                    }

                    total++;

                    if (code % 2 === 0) {
                        evenCount++;
                    } else {
                        oddCount++;
                    }
                }
                console.log("--- Kết quả phân loại mã sách ---");
                console.log("Tổng số mã sách đã nhập: " + total);
                console.log("Số mã chẵn (Sách khoa học): " + evenCount);
                console.log("Số mã lẻ (Sách nghệ thuật): " + oddCount);
                break;

            case 2:
                let rows, cols;
                do {
                    rows = +prompt('Nhập số hàng');
                    if (rows <= 0 || !Number.isInteger(rows)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }

                    cols = +prompt('Nhập số cột');
                    if (cols <= 0 || !Number.isInteger(cols)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }
                    break;
                } while (true);

                console.log(`--- Bản đồ kho sách (${rows}x${cols}) ---`);
                for (let i = 1; i <= rows; i++) {
                    let line = "";
                    for (let j = 1; j <= cols; j++) {
                        if (i === j) {
                            line += (`[${i} - ${j}] (Kệ ưu tiên) `);
                        } else {
                            line += (`[${i} - ${j}] `);
                        }
                    }
                    console.log(line);
                }
                break;

            case 3:
                let books, fee, years;

                do {
                    books = +prompt('Nhập số sách');
                    if (books <= 0 || !Number.isInteger(books)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }

                    fee = +prompt('Nhập phí bảo trì hiện tại cho 1 cuốn');
                    if (fee <= 0 || !Number.isInteger(fee)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }

                    years = +prompt('Nhập số năm dự toán');
                    if (years <= 0 || !Number.isInteger(years)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }
                    break;
                } while (true);

                console.log("--- Dự toán phí bảo trì sách theo năm ---");
                for (let i = 1; i <= years; i++) {
                    let total = fee * books;
                    console.log(`Năm ${i}: ${Math.round(total)} VNĐ (Đơn giá: ${Math.round(fee)}/cuốn)`);
                    fee *= 1.1;
                }
                break;

            case 4:
                let lucky;
                let luckyCount = 0;
                let luckyList = "";
                do {
                    lucky = +prompt('Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu?')
                    if (lucky <= 0 || !Number.isInteger(lucky)) {
                        alert("Không phải số nguyên dương!");
                        continue;
                    }
                    break;
                } while (true);

                console.log('--- Danh sách mã sách may mắn ---');
                for (let i = 1; i <= lucky; i++) {
                    if (i % 3 === 0 && i % 5 !== 0) {
                        luckyCount++;
                        luckyList += (`${i} `);
                    }
                }
                alert(`Tìm thấy ${luckyCount} mã may mắn. xem chi tiết tại Console.`);
                console.log(luckyList);
                console.log(`=> Tổng cộng có ${luckyCount} mã may mắn`);
                break;

            case 5:
                console.log("Hẹn gặp lại!");
                break;

            default:
                console.log("Lựa chọn không hợp lệ, vui lòng chọn lại!");
        }
    } while (choice !== 5)
}