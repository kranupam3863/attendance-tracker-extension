// When a new tab is created, check if attendance is marked for today
chrome.tabs.onCreated.addListener(function(tab) {
    checkAttendance();
});

function checkAttendance() {
    const today = new Date().toISOString().split("T")[0];

    chrome.storage.local.get(["attendanceRecords"], function (data) {
        let records = data.attendanceRecords || {};

        // If attendance is not marked for today, show a reminder notification
        if (!records[today]) {
            chrome.notifications.create({
                type: "basic",
                iconUrl: "icon.png",
                title: "Attendance Reminder",
                message: "You haven't marked attendance today!",
                priority: 2
            });
            // Listener to open the popup when the notification is clicked
            chrome.notifications.onClicked.addListener(function(notificationId) {
                // If you want to open the extension popup directly
                //chrome.action.openPopup();
                
                // Alternatively, open a new tab (if you want to navigate to a specific page)
                chrome.tabs.create({ url: chrome.runtime.getURL("popup.html") });
            });
        }
    });
}
