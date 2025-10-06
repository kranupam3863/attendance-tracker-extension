document.addEventListener("DOMContentLoaded", function () {
    const attendanceSelect = document.getElementById("attendance");
    const saveButton = document.getElementById("save");
    const exportButton = document.getElementById("export");
    const statusMessage = document.getElementById("status");

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    chrome.storage.local.get(["attendanceRecords"], function (data) {
        let records = data.attendanceRecords || {};
        if (records[today]) {
            attendanceSelect.value = records[today];
            attendanceSelect.disabled = true;
            saveButton.disabled = true;
            statusMessage.textContent = "Attendance already marked.";
        }
    });

    // Save attendance
    saveButton.addEventListener("click", function () {
        const selectedAttendance = attendanceSelect.value;
        if (!selectedAttendance) {
            statusMessage.textContent = "Please select an option!";
            return;
        }

        chrome.storage.local.get(["attendanceRecords"], function (data) {
            let records = data.attendanceRecords || {};

            // If attendance is already marked, prevent overwriting
            if (records[today]) {
                statusMessage.textContent = "Attendance already marked!";
                return;
            }

            records[today] = selectedAttendance;

            chrome.storage.local.set({ attendanceRecords: records }, function () {
                statusMessage.textContent = "Attendance saved!";
                attendanceSelect.disabled = true;
                saveButton.disabled = true;
            });
        });
    });

    // Export attendance as CSV
    exportButton.addEventListener("click", function () {
        chrome.storage.local.get(["attendanceRecords"], function (data) {
            let records = data.attendanceRecords || {};
            let csvContent = "Date,Attendance\n";
            for (let date in records) {
                csvContent += `${date},${records[date]}\n`;
            }

            let blob = new Blob([csvContent], { type: "text/csv" });
            let url = URL.createObjectURL(blob);
            let a = document.createElement("a");
            a.href = url;
            a.download = "attendance.csv";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    });
    document.getElementById("clear").addEventListener("click", function () {
        chrome.storage.local.remove("attendanceRecords", function () {
            alert("Attendance data cleared.");
            location.reload(); // Refresh UI
        });
    });
});
