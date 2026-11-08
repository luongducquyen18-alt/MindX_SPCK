// Nạp Bootstrap JS + Firebase SDK + config dùng chung mọi trang, theo đúng
// thứ tự, mà không cần copy lại cả khối <script> trong từng file html.
//
// window.vendorReady là 1 Promise - các file js khác (guest.js, login.js,
// register.js, get-product.js...) phải bọc code trong
// "vendorReady.then(() => { ... })" thì mới chắc chắn Bootstrap/Firebase
// đã load xong trước khi chạy.

const VENDOR_SCRIPTS = [
  {
    src: "https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js",
    integrity: "sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM",
  },
  { src: "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js" },
  { src: "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js" },
  { src: "https://www.gstatic.com/firebasejs/10.13.2/firebase-storage-compat.js" },
  { src: "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth-compat.js" },
  { src: "./src/js/config/firebase-config.js" },
];

function loadScript({ src, integrity }) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    if (integrity) {
      script.integrity = integrity;
      script.crossOrigin = "anonymous";
    }
    script.onload = resolve;
    script.onerror = () => reject(new Error("Không load được script: " + src));
    document.head.appendChild(script);
  });
}

// Nạp lần lượt từng script, cái sau chỉ bắt đầu khi cái trước đã xong
window.vendorReady = VENDOR_SCRIPTS.reduce(
  (promise, item) => promise.then(() => loadScript(item)),
  Promise.resolve()
);
