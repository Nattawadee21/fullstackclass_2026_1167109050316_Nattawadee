
// เลือก Form
const form = document.getElementById("contactForm");

// เลือกช่องข้อความและตัวนับ
const message = document.getElementById("message");
const count = document.getElementById("count");

// นับจำนวนตัวอักษร
message.addEventListener("input", function() {
    count.textContent = message.value.length;
});

// ตรวจสอบข้อมูลเมื่อกดส่งข้อความ
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // รับค่าจากช่องกรอกข้อมูล
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value;
    const text = message.value.trim();

    // ตรวจสอบชื่อ
    if (name === "") {
        alert("กรุณากรอกชื่อ-นามสกุล");
        return;
    }

    // ตรวจสอบอีเมล
    if (email === "") {
        alert("กรุณากรอกอีเมล");
        return;
    }

    // ตรวจสอบรูปแบบอีเมล
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("กรุณากรอกอีเมลให้ถูกต้อง");
        return;
    }

    // ตรวจสอบหัวข้อ
    if (topic === "") {
        alert("กรุณาเลือกหัวข้อ");
        return;
    }

    // ตรวจสอบข้อความ
    if (text === "") {
        alert("กรุณากรอกข้อความ");
        return;
    }

    // หากกรอกข้อมูลครบถ้วน
    alert("ส่งข้อความเสร็จสิ้น");

    // ล้างข้อมูลในฟอร์ม
    form.reset();

    // รีเซ็ตตัวนับตัวอักษร
    count.textContent = "0";

});

// ปุ่มเปลี่ยนธีม
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

});

// ปุ่ม Reset
form.addEventListener("reset", function() {
    count.textContent = "0";
});
