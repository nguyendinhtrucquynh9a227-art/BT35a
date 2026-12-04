
// ======================================
// BÀI TẬP 35a - GAME LẬT THẺ TÌM CẶP HÌNH
// ======================================


// 1. Khai báo các biểu tượng
const bieuTuong = [
    "🐶",
    "🐱",
    "🐰",
    "🦊",
    "🐼",
    "🐸",
    "🍎",
    "🍓"
];


// 2. Lấy các phần tử HTML
const gameBoard = document.getElementById("gameBoard");

const soLuot = document.getElementById("soLuot");

const soCap = document.getElementById("soCap");

const btnChoiLai = document.getElementById("btnChoiLai");

const hopThoai = document.getElementById("hopThoai");

const ketQuaLuot = document.getElementById("ketQuaLuot");

const btnChoiTiep = document.getElementById("btnChoiTiep");


// 3. Khai báo các biến của trò chơi
let danhSachThe = [];

let theDaLat = [];

let soLuotLat = 0;

let soCapTimDuoc = 0;

let khoaGame = false;


// 4. Hàm xáo trộn mảng ngẫu nhiên
function tronNgauNhien(mang) {

    for (let i = mang.length - 1; i > 0; i--) {

        // Tạo vị trí ngẫu nhiên
        const j = Math.floor(Math.random() * (i + 1));

        // Hoán đổi hai phần tử
        [mang[i], mang[j]] = [mang[j], mang[i]];
    }

    return mang;
}


// 5. Hàm bắt đầu trò chơi
function batDauGame() {

    // Nhân đôi 8 biểu tượng thành 16 thẻ
    danhSachThe = [...bieuTuong, ...bieuTuong];

    // Xáo trộn vị trí các thẻ
    tronNgauNhien(danhSachThe);

    // Đặt lại các thông số
    theDaLat = [];

    soLuotLat = 0;

    soCapTimDuoc = 0;

    khoaGame = false;

    // Cập nhật giao diện
    soLuot.textContent = soLuotLat;

    soCap.textContent = "0/8";

    // Ẩn hộp thoại chiến thắng
    hopThoai.classList.add("hidden");

    // Xóa các thẻ cũ
    gameBoard.innerHTML = "";

    // Tạo 16 thẻ mới
    danhSachThe.forEach(function(bieuTuongThe, index) {

        // Tạo phần tử thẻ
        const card = document.createElement("div");

        card.className = "card";

        // Gán biểu tượng cho thẻ
        card.dataset.value = bieuTuongThe;

        card.dataset.index = index;

        // Tạo cấu trúc hai mặt thẻ
        card.innerHTML = `
            <div class="card-inner">

                <div class="card-front">
                    ?
                </div>

                <div class="card-back">
                    ${bieuTuongThe}
                </div>

            </div>
        `;

        // Gắn sự kiện click
        card.addEventListener("click", function() {

            latThe(card);

        });

        // Đưa thẻ vào bảng game
        gameBoard.appendChild(card);

    });

}


// 6. Hàm xử lý khi người chơi lật thẻ
function latThe(card) {

    // Không cho lật khi game đang bị khóa
    if (khoaGame) {
        return;
    }

    // Không cho lật thẻ đã mở hoặc đã tìm được cặp
    if (
        card.classList.contains("flipped") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    // Lật ngửa thẻ
    card.classList.add("flipped");

    // Lưu thẻ vừa lật
    theDaLat.push(card);


    // Khi đã lật đủ 2 thẻ
    if (theDaLat.length === 2) {

        // Tăng số lượt lật
        soLuotLat++;

        soLuot.textContent = soLuotLat;

        // Khóa thao tác trong lúc kiểm tra
        khoaGame = true;

        // Kiểm tra hai thẻ có giống nhau không
        kiemTraCapThe();

    }

}


// 7. Hàm kiểm tra hai thẻ
function kiemTraCapThe() {

    const theThuNhat = theDaLat[0];

    const theThuHai = theDaLat[1];

    // So sánh biểu tượng của hai thẻ
    if (
        theThuNhat.dataset.value ===
        theThuHai.dataset.value
    ) {

        // Nếu giống nhau, giữ nguyên hai thẻ
        theThuNhat.classList.add("matched");

        theThuHai.classList.add("matched");

        // Tăng số cặp tìm được
        soCapTimDuoc++;

        soCap.textContent = soCapTimDuoc + "/8";

        // Xóa danh sách hai thẻ vừa lật
        theDaLat = [];

        // Mở khóa trò chơi
        khoaGame = false;

        // Kiểm tra điều kiện chiến thắng
        kiemTraChienThang();

    } else {

        // Nếu khác nhau, chờ 1 giây rồi úp lại
        setTimeout(function() {

            theThuNhat.classList.remove("flipped");

            theThuHai.classList.remove("flipped");

            // Xóa danh sách thẻ đã lật
            theDaLat = [];

            // Cho phép người chơi tiếp tục
            khoaGame = false;

        }, 1000);

    }

}


// 8. Kiểm tra điều kiện chiến thắng
function kiemTraChienThang() {

    // Khi tìm đủ 8 cặp
    if (soCapTimDuoc === 8) {

        // Hiển thị số lượt trong bảng kết quả
        ketQuaLuot.textContent = soLuotLat;

        // Hiển thị hộp thoại chiến thắng
        hopThoai.classList.remove("hidden");

    }

}


// 9. Chức năng chơi lại
function choiLai() {

    batDauGame();

}


// 10. Gắn sự kiện cho nút chơi lại
btnChoiLai.addEventListener("click", choiLai);

btnChoiTiep.addEventListener("click", choiLai);


// 11. Khởi động trò chơi khi mở trang
batDauGame();
