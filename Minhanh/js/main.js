/* =========================================================
   Website cá nhân - Hoàng Thị Minh Anh
   File: js/main.js (dùng chung cho cả 5 trang)
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  // 1. Mở / đóng menu trên điện thoại
  var nutMenu = document.querySelector(".nut-menu");
  var menu = document.querySelector(".menu");
  if (nutMenu && menu) {
    nutMenu.addEventListener("click", function () {
      menu.classList.toggle("mo");
      var dangMo = menu.classList.contains("mo");
      nutMenu.setAttribute("aria-expanded", dangMo);
      nutMenu.textContent = dangMo ? "✕" : "☰";
    });
  }

  // 2. Tự động tô đậm mục menu của trang đang xem
  var tenTrang = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".menu a").forEach(function (lienKet) {
    if (lienKet.getAttribute("href") === tenTrang) {
      lienKet.classList.add("dang-xem");
    }
  });

  // 3. Hiển thị năm hiện tại ở chân trang
  var oNam = document.getElementById("nam-hien-tai");
  if (oNam) {
    oNam.textContent = new Date().getFullYear();
  }

  // 4. Nút "lên đầu trang"
  var nutLenDau = document.querySelector(".nut-len-dau");
  if (nutLenDau) {
    window.addEventListener("scroll", function () {
      nutLenDau.classList.toggle("hien", window.scrollY > 400);
    });
    nutLenDau.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 5. Hiệu ứng các khối hiện dần khi cuộn tới
  var cacKhoi = document.querySelectorAll(".hien-dan");
  if ("IntersectionObserver" in window) {
    var quanSat = new IntersectionObserver(
      function (danhSach) {
        danhSach.forEach(function (muc) {
          if (muc.isIntersecting) {
            muc.target.classList.add("da-hien");
            quanSat.unobserve(muc.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cacKhoi.forEach(function (khoi) {
      quanSat.observe(khoi);
    });
  } else {
    cacKhoi.forEach(function (khoi) {
      khoi.classList.add("da-hien");
    });
  }

  // 6. Kiểm tra dữ liệu form liên hệ
  var form = document.getElementById("form-lien-he");
  if (form) {
    form.addEventListener("submit", function (suKien) {
      suKien.preventDefault();

      var hoTen = form.hoTen;
      var email = form.email;
      var chuDe = form.chuDe;
      var noiDung = form.noiDung;
      var hopLe = true;

      function baoLoi(oNhap, thongDiep) {
        var oLoi = document.getElementById("loi-" + oNhap.name);
        if (thongDiep) {
          oNhap.classList.add("co-loi");
          oLoi.textContent = thongDiep;
          hopLe = false;
        } else {
          oNhap.classList.remove("co-loi");
          oLoi.textContent = "";
        }
      }

      var mauEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      baoLoi(hoTen, hoTen.value.trim().length < 2 ? "Vui lòng nhập họ tên (ít nhất 2 ký tự)." : "");
      baoLoi(
        email,
        email.value.trim() === ""
          ? "Vui lòng nhập email."
          : !mauEmail.test(email.value.trim())
          ? "Email không đúng định dạng (ví dụ: ten@gmail.com)."
          : ""
      );
      baoLoi(chuDe, chuDe.value === "" ? "Vui lòng chọn chủ đề." : "");
      baoLoi(noiDung, noiDung.value.trim().length < 10 ? "Nội dung cần ít nhất 10 ký tự." : "");

      var thongBao = document.getElementById("thong-bao");
      if (hopLe) {
        thongBao.textContent =
          "Cảm ơn " + hoTen.value.trim() + "! Tin nhắn của bạn đã được ghi nhận, Minh Anh sẽ phản hồi sớm.";
        thongBao.classList.add("hien");
        form.reset();
      } else {
        thongBao.classList.remove("hien");
      }
    });
  }
});
