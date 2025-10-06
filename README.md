# 📅 Attendance Tracker Chrome Extension

A simple and efficient Chrome extension to track your daily Work From Home (WFH) and Office attendance. Never forget to mark your attendance again with smart reminders and easy-to-use interface!

## ✨ Features

- **📝 Daily Attendance Tracking**: Mark your attendance as WFH or Office with a single click
- **🔔 Smart Reminders**: Automatic notifications when you haven't marked attendance for the day
- **📊 CSV Export**: Export your attendance history for reporting or analysis
- **🛡️ Duplicate Prevention**: Prevents accidental overwriting of already marked attendance
- **💾 Local Storage**: Your data stays private and secure on your device
- **🎯 Clean Interface**: Simple, intuitive popup design
- **⚡ Lightweight**: Minimal resource usage with background monitoring

## 📦 Installation Guide

1. **Download the Extension**
   ```bash
   git clone https://github.com/kranupam3863/attendance-tracker-extension.git
   cd attendance-tracker-extension
   ```
   *Or download as ZIP and extract*

2. **Open Chrome Extensions Page**
   - Open Google Chrome
   - Navigate to `chrome://extensions/`
   - Or click: Menu (⋮) → More Tools → Extensions

3. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner
   - This will show additional options

4. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to the folder containing the extension files
   - Select the folder and click "Select Folder"

5. **Verify Installation**
   - The extension should appear in your extensions list
   - You'll see the Attendance Tracker icon in your Chrome toolbar
   - Pin it for easy access by clicking the puzzle piece icon

## 🚀 Usage

### First Time Setup
1. Click the Attendance Tracker icon in your Chrome toolbar
2. Select your attendance type from the dropdown:
   - **WFH**: Work From Home
   - **Office**: Working from Office
3. Click "Save" to record your attendance

### Daily Usage
- **Automatic Reminders**: You'll get a notification if you haven't marked attendance
- **Quick Access**: Click the extension icon anytime to mark attendance
- **One-Time Daily**: Once marked, you can't change that day's attendance (prevents accidents)

### Export Data
1. Click the extension icon
2. Click "Export CSV" to download your attendance history
3. Open the downloaded file in Excel, Google Sheets, or any CSV viewer

### Clear Data
- Click "Clear Data" to remove all attendance records (use with caution!)


## 🔒 Privacy & Security

- **100% Local**: All data is stored locally on your device using Chrome's storage API
- **No External Servers**: No data is sent to any external servers
- **No Personal Info**: Only stores dates and attendance type (WFH/Office)
- **Secure Storage**: Uses Chrome's built-in secure storage mechanisms

## 🛠️ Development

### Prerequisites
- Google Chrome (latest version)
- Basic knowledge of HTML, CSS, JavaScript

### Local Development
1. Clone the repository
2. Make your changes
3. Reload the extension in `chrome://extensions/`
4. Test your changes

### Contributing
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🐛 Troubleshooting

### Common Issues

**Extension not showing in toolbar:**
- Check if the extension is enabled in `chrome://extensions/`
- Try pinning the extension by clicking the puzzle piece icon

**Notifications not working:**
- Ensure Chrome notifications are enabled for the extension
- Check your system notification settings

**Data not saving:**
- Make sure you have sufficient storage space
- Try reloading the extension

**CSV export not working:**
- Check if your browser allows file downloads
- Ensure popup blockers aren't interfering

### Getting Help
- Open an issue on GitHub for bugs or feature requests
- Check existing issues before creating new ones

## 📋 Requirements

- **Chrome Version**: 88+ (Manifest V3 support)
- **Permissions Required**:
  - `storage`: To save attendance data locally
  - `notifications`: To show reminder notifications
  - `tabs`: To detect when new tabs are opened for smart reminders

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## ⭐ Support

If you find this extension helpful, please:
- ⭐ Star this repository
- 🐛 Report any bugs you find
- 💡 Suggest new features
- 🔄 Share with colleagues who might find it useful

## 📞 Contact

- **Author**: Kumar Anupam
- **Email**: kranupam3863@gmail.com
- **GitHub**: [@kranupam3863](https://github.com/kranupam3863)

---

**Made with ❤️ for better attendance tracking**
