//menu
var tombolMenu = $(".tombol-menu");
var menu = $("nav .menu ul");

//toggle menu saat tombol diklik
tombolMenu.on("click", function (e) {
  e.preventDefault();
  e.stopPropagation();
  menu.toggle();
});

//cegah klik didalam menu menutup menu
menu.on("click", function (e) {
  e.stopPropagation();
});

//klik di luar menu & tombol tutup menu
$(document).on("click", function (e) {
  if (!$(e.target).closest(".menu").length) {
    menu.hide();
  }
});

$(document).ready(function () {
  var width = $(window).width();
  if (width < 990) {
    klikMenu();
  }
});

//cek lebar
$(window).resize(function () {
  var width = $(window).width();
  if (width > 989) {
    menu.css("display", "block");
    //display:block
  } else {
    menu.css("display", "none");
  }
  klikMenu();
});

//efel scrol
$(document).ready(function () {
  var scroll_pos = 0;
  $(document).scroll(function () {
    scroll_pos = $(this).scrollTop();
    if (scroll_pos > 0) {
      $("nav").addClass("putih");
    } else {
      $("nav").removeClass("putih");
    }
  });
});

//masuk wa
function sendwhatsapp() {
  var phonenumber = "+6285708440887";

  var name = document.querySelector(".name").value;
  var email = document.querySelector(".email").value;
  var country = document.querySelector(".country").value;
  var message = document.querySelector(".message").value;

  var url =
    "https://wa.me/" +
    phonenumber +
    "?text=" +
    "*Nama :* " +
    name +
    "%0a" +
    "*Email :* " +
    email +
    "%0a" +
    "*Alamat :* " +
    country +
    "%0a" +
    "*Pesan :* " +
    message +
    "%0a%0a" +
    "Berita pesan masuk pendaftaran di BossWan Alat Berat";

  window.open(url, "_blank").focus();
}
