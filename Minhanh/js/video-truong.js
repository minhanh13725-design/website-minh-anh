/* =========================================================
   Website cá nhân - Hoàng Thị Minh Anh
   File: js/video-truong.js (chỉ dùng ở trang truong-thpt.html)
   Chức năng: video phóng sự 60 năm trường (YouTube)
   - Khi lướt tới video (hiện ít nhất 50%) thì video tự phát, tắt tiếng
     (trình duyệt chỉ cho tự phát khi tắt tiếng; người xem bấm loa để bật tiếng)
   - Khi lướt qua khỏi video thì tạm dừng, lướt lại thì phát tiếp
   Dùng YouTube IFrame Player API: https://developers.google.com/youtube/iframe_api_reference
   ========================================================= */

(function () {
  var khung = document.getElementById("video-60-nam-player");
  if (!khung) return;

  var maVideo = khung.dataset.youtubeId;
  var trinhPhat = null;      // đối tượng YT.Player
  var sanSang = false;       // trình phát đã tải xong chưa
  var dangHien = false;      // video có đang nằm trên màn hình không

  // 1. Tải thư viện YouTube IFrame API
  var theScript = document.createElement("script");
  theScript.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(theScript);

  // 2. YouTube gọi hàm này khi thư viện tải xong
  window.onYouTubeIframeAPIReady = function () {
    trinhPhat = new YT.Player("video-60-nam-player", {
      videoId: maVideo,
      playerVars: {
        mute: 1,        // tắt tiếng để được phép tự phát
        playsinline: 1, // phát ngay trong trang trên điện thoại
        rel: 0          // cuối video chỉ gợi ý video cùng kênh
      },
      events: {
        onReady: function () {
          sanSang = true;
          if (dangHien) phatVideo();
        }
      }
    });
  };

  function phatVideo() {
    if (!sanSang) return;
    trinhPhat.playVideo();
  }

  function dungVideo() {
    if (!sanSang) return;
    trinhPhat.pauseVideo();
  }

  // 3. Theo dõi khi video hiện / khuất khỏi màn hình
  var vungVideo = khung.parentNode; // .khung-video
  if ("IntersectionObserver" in window) {
    var quanSat = new IntersectionObserver(
      function (danhSach) {
        danhSach.forEach(function (muc) {
          dangHien = muc.isIntersecting;
          if (dangHien) phatVideo();
          else dungVideo();
        });
      },
      { threshold: 0.5 }
    );
    quanSat.observe(vungVideo);
  }
})();
