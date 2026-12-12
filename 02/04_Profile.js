
// เลือกปุ่มเปลี่ยนธีม
const themeToggle = document.getElementById("themeToggle");

// เมื่อคลิกปุ่ม
themeToggle.addEventListener("click", function() {

    // เพิ่มหรือลบ Dark Mode
    document.body.classList.toggle("dark");

    // เปลี่ยนสัญลักษณ์ปุ่ม
    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});
