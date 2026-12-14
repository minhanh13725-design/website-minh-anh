/* =========================================================
   Website cá nhân - Hoàng Thị Minh Anh
   File: js/ky-niem.js (chỉ dùng ở trang so-thich.html)
   Chức năng: phần Kỷ niệm du lịch
   - Gọn hàng ảnh nhỏ (hiện 3 ảnh, ảnh thứ 3 ghi "+N" nếu còn nhiều)
   - Video trên ảnh bìa: máy tính phát khi di chuột vào, điện thoại tự phát khi cuộn tới
   - Tự xếp các chuyến đi theo thời gian, mới nhất lên đầu
   - Bấm vào ảnh để xem phóng to, chuyển ảnh bằng nút hoặc phím mũi tên
   Các chuyến đi được viết cố định trong so-thich.html.
   ========================================================= */

(function () {
  var danhSach = document.getElementById("danh-sach-ky-niem");
  if (!danhSach) return;

  /* ---------- 1. Hàm xử lý thẻ chuyến đi ---------- */
  // Gọn phần ảnh nhỏ: chỉ hiện 3 ảnh, ảnh thứ 3 ghi "+N" nếu còn nhiều hơn
  function lamGonAnhNho(the) {
    var khoiNho = the.querySelector(".anh-nho");
    if (!khoiNho) return;
    var cacAnh = khoiNho.querySelectorAll("img");
    khoiNho.innerHTML = "";
    cacAnh.forEach(function (anh, i) {
      var o = document.createElement("div");
      o.className = "o-anh-nho";
      o.appendChild(anh);
      if (i > 2) o.classList.add("an");
      if (i === 2 && cacAnh.length > 3) {
        var conLai = document.createElement("span");
        conLai.className = "con-lai";
        conLai.textContent = "+" + (cacAnh.length - 2);
        o.appendChild(conLai);
      }
      khoiNho.appendChild(o);
    });

    // Ghi số ảnh của chuyến đi
    var noiDung = the.querySelector(".noi-dung-chuyen-di");
    if (noiDung && !noiDung.querySelector(".so-anh")) {
      var soAnh = document.createElement("span");
      soAnh.className = "so-anh";
      soAnh.textContent =
        the.querySelectorAll(".anh-chuyen-di img").length +
        " ảnh" +
        (the.querySelector(".anh-bia[data-video]") ? " · 1 video" : "");
      noiDung.appendChild(soAnh);
    }
  }

  // Video trên ảnh bìa: máy tính phát khi di chuột vào, điện thoại tự phát khi cuộn tới.
  // Cách dùng: thêm data-video="images/ten-video.mp4" vào thẻ <img class="anh-bia">
  var coChuot = window.matchMedia("(hover: hover)").matches;
  var quanSatVideo =
    !coChuot && "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (danhSach) {
            danhSach.forEach(function (muc) {
              if (muc.isIntersecting) muc.target.phatVideo();
              else muc.target.dungVideo();
            });
          },
          { threshold: 0.6 }
        )
      : null;

  function ganVideoBia(the) {
    var anhBia = the.querySelector(".anh-bia[data-video]");
    if (!anhBia || anhBia.parentNode.classList.contains("bia")) return;

    var khung = document.createElement("div");
    khung.className = "bia";
    anhBia.parentNode.insertBefore(khung, anhBia);
    khung.appendChild(anhBia);

    var video = document.createElement("video");
    video.className = "video-bia";
    video.src = anhBia.dataset.video;
    video.poster = anhBia.src;
    video.muted = true; // tắt tiếng để trình duyệt cho phép tự phát
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("aria-hidden", "true");
    khung.appendChild(video);

    var nhan = document.createElement("span");
    nhan.className = "nhan-video";
    nhan.textContent = "▶";
    khung.appendChild(nhan);

    // Chỉ hiện video khi nó đã thật sự chạy, tránh nháy màn hình đen
    video.addEventListener("playing", function () {
      khung.classList.add("dang-phat");
    });

    khung.phatVideo = function () {
      video.currentTime = 0;
      var hua = video.play();
      if (hua && hua.catch) hua.catch(function () {});
    };
    khung.dungVideo = function () {
      video.pause();
      video.currentTime = 0;
      khung.classList.remove("dang-phat");
    };

    if (coChuot) {
      khung.addEventListener("mouseenter", khung.phatVideo);
      khung.addEventListener("mouseleave", khung.dungVideo);
    } else if (quanSatVideo) {
      quanSatVideo.observe(khung);
    }
  }

  // Xếp tất cả thẻ theo thời gian, mới nhất lên đầu
  function sapXepThe() {
    var cacThe = Array.prototype.slice.call(danhSach.querySelectorAll(".the-chuyen-di"));
    cacThe.sort(function (a, b) {
      return (b.dataset.thoiGian || "").localeCompare(a.dataset.thoiGian || "");
    });
    cacThe.forEach(function (the) {
      danhSach.appendChild(the);
    });
  }

  /* ---------- 2. Chuẩn bị các thẻ khi trang tải xong ---------- */
  danhSach.querySelectorAll(".the-chuyen-di").forEach(function (the) {
    lamGonAnhNho(the);
    ganVideoBia(the);
  });
  sapXepThe();

  // Bấm vào ảnh (ảnh bìa hoặc ảnh nhỏ) để mở chế độ xem phóng to
  danhSach.addEventListener("click", function (e) {
    var anh = e.target.closest(".anh-chuyen-di img, .anh-nho .o-anh-nho");
    if (!anh) return;
    var the = anh.closest(".the-chuyen-di");
    var cacAnh = Array.prototype.slice.call(the.querySelectorAll(".anh-chuyen-di img"));
    var anhBam = anh.tagName === "IMG" ? anh : anh.querySelector("img");
    moXemAnh(the, cacAnh, cacAnh.indexOf(anhBam));
  });

  /* ---------- 3. Xem ảnh phóng to ---------- */
  var xemAnh = document.getElementById("xem-anh");
  var anhLon = document.getElementById("anh-lon");
  var chuThich = document.getElementById("chu-thich-anh");
  var nutTruoc = document.getElementById("anh-truoc");
  var nutSau = document.getElementById("anh-sau");
  var dsXem = [];
  var viTri = 0;
  var tenChuyenDi = "";

  function hienAnh() {
    anhLon.src = dsXem[viTri].src;
    anhLon.alt = dsXem[viTri].alt;
    chuThich.textContent = tenChuyenDi + " · Ảnh " + (viTri + 1) + "/" + dsXem.length;
    nutTruoc.hidden = nutSau.hidden = dsXem.length < 2;
  }

  function moXemAnh(the, cacAnh, batDau) {
    dsXem = cacAnh;
    viTri = Math.max(0, batDau);
    tenChuyenDi = the.querySelector("h3").textContent;
    hienAnh();
    xemAnh.hidden = false;
    document.body.classList.add("khoa-cuon");
  }

  function dongXemAnh() {
    xemAnh.hidden = true;
    document.body.classList.remove("khoa-cuon");
  }

  function chuyenAnh(buoc) {
    viTri = (viTri + buoc + dsXem.length) % dsXem.length;
    hienAnh();
  }

  nutTruoc.addEventListener("click", function () {
    chuyenAnh(-1);
  });
  nutSau.addEventListener("click", function () {
    chuyenAnh(1);
  });
  document.getElementById("dong-xem-anh").addEventListener("click", dongXemAnh);
  xemAnh.addEventListener("click", function (e) {
    if (e.target === xemAnh) dongXemAnh();
  });

  document.addEventListener("keydown", function (e) {
    if (xemAnh.hidden) return;
    if (e.key === "Escape") dongXemAnh();
    if (e.key === "ArrowLeft") chuyenAnh(-1);
    if (e.key === "ArrowRight") chuyenAnh(1);
  });
})();
