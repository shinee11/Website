document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");
    const message = document.getElementById("message");
    const downloadBtn = document.getElementById("downloadExcel");

    // 🧪 ШАЛГАЛТ
    console.log("Download button:", downloadBtn);

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const lastname = document.getElementById("lastname").value.trim();
        const firstname = document.getElementById("firstname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            message.textContent = "Имэйл формат буруу байна!";
            message.style.color = "red";
            return;
        }

        let records = JSON.parse(localStorage.getItem("registrations")) || [];

        records.push({ lastname, firstname, phone, email });

        localStorage.setItem("registrations", JSON.stringify(records));

        message.textContent = "Бүртгэл амжилттай хийгдлээ ✔";
        message.style.color = "green";

        form.reset();
    });

    // 📥 EXCEL ТАТАХ
    downloadBtn.addEventListener("click", function () {
        const records = JSON.parse(localStorage.getItem("registrations")) || [];

        if (records.length === 0) {
            alert("Бүртгэл байхгүй байна!");
            return;
        }

        let csv = "Овог,Нэр,Утас,Имэйл\n";

        records.forEach(r => {
            csv += `${r.lastname},${r.firstname},${r.phone},${r.email}\n`;
        });

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "Register.csv";
        link.click();
    });

});