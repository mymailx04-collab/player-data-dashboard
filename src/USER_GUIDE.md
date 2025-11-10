# OR BENDA Player Performance Tracker - User Guide

## 🌟 New Features

### 1. Editable Player Profile

**Location**: Dashboard page - Player Profile card (top section)

**How to Edit Player Name:**
1. Click the ✏️ (edit) icon next to the player name "OR BENDA"
2. The name becomes an editable text field
3. Type the new player name
4. Click the ✅ (check) button to save or ❌ (X) to cancel
5. A success message will appear confirming the update
6. The new name is automatically saved and will persist even after closing the browser

**How to Edit Jersey Number:**
1. Click the ✏️ (edit) icon next to the jersey number (default: 10)
2. The number becomes an editable input field
3. Enter the new jersey number
4. Click the ✅ (check) button to save or ❌ (X) to cancel
5. A success message will appear confirming the update
6. The jersey number must be a valid number

**Features:**
- ✅ Real-time editing with inline UI
- ✅ Data persists in browser localStorage
- ✅ Works in both English and Hebrew
- ✅ Toast notifications for feedback
- ✅ Input validation for jersey number

---

### 2. Multiple Video Uploads with Auto Thumbnails

**Location**: 
- Data Entry form (when adding/editing match data)
- Match Details page → Video Highlights tab

**How to Add Videos:**

**Method 1: YouTube Link**
1. Click "+ Add Video" button
2. Paste a YouTube URL in the link field
   - Supports: youtube.com/watch?v=...
   - Supports: youtu.be/...
3. The system automatically:
   - Detects the YouTube video ID
   - Fetches the thumbnail image
   - Displays a preview with play button overlay
4. Add a label (e.g., "Goal - 23rd minute", "Assist - 45th minute")
5. Video is ready!

**Method 2: File Upload**
1. Click "+ Add Video" button
2. Click the 📁 (upload) button next to the URL field
3. Select a video file from your computer (MP4, MOV, etc.)
4. The file name will be displayed
5. Add a label to describe the video
6. Video is ready!

**Managing Videos:**
- **Add More**: Click "+ Add Video" to add as many videos as needed
- **Delete**: Click the 🗑️ (trash) icon on any video card to remove it
- **Edit Labels**: Change the label text at any time

**Features:**
- ✅ Automatic YouTube thumbnail generation
- ✅ Loading animation while fetching thumbnails
- ✅ Support for multiple video formats
- ✅ Custom labels for organization
- ✅ Beautiful 16:9 preview cards
- ✅ Delete individual videos easily
- ✅ Bilingual support (English/Hebrew)

---

### 3. Gold Theme Throughout

**What Changed:**
The entire application now uses a premium gold color scheme instead of dark/black backgrounds.

**Color Palette:**
- **Main Background**: Bright Gold (#FDD835)
- **Cards**: Light Gold (#FFE57F)
- **Accents**: Dark Gold (#FBC02D)
- **Text**: Black for excellent readability
- **Borders**: Subtle black transparency

**Where Applied:**
- ✅ All dashboard cards and KPIs
- ✅ Match log table
- ✅ Data entry form
- ✅ Match details tabs
- ✅ Analysis & drills tables
- ✅ Settings page
- ✅ Sidebar navigation
- ✅ All buttons and inputs
- ✅ Dropdowns and menus

**Benefits:**
- Professional, elite appearance
- Excellent text readability
- Consistent visual identity
- Smooth transitions and animations

---

## 📱 Using the Application

### Dashboard
- View season statistics in 8 KPI cards
- See player profile with photo upload
- Check season comparison charts
- All data updates in real-time

### Match Log
- View all matches in a detailed table
- Filter by opponent, competition, or result
- See positions played with color-coded chips
- Track goals, assists, ratings, and involvement %
- Export data to CSV or JSON

### Data Entry
- Add new match data with comprehensive form
- **NEW**: Add multiple videos per match
- Upload player photo (drag & drop or click)
- Select multiple positions with time ranges
- Auto-calculate involvement percentage
- Form validation ensures data quality

### Match Details
- View detailed match information
- Timeline of key events
- Match notes and coach comments
- **NEW**: Video highlights with multiple videos
- Analysis items linked to the match

### Analysis & Drills
- Track improvement areas
- Add video clips for analysis
- Link training drills to matches
- Monitor progress over time

### Settings
- Switch between English (LTR) and Hebrew (RTL)
- Toggle between light and dark themes (both use gold colors)
- Export/import match data
- Preview language formatting

---

## 🎨 Visual Features

### Animations
- Smooth fade-in effects on page load
- Hover animations on cards and buttons
- Gold glow effects on active elements
- Slide-in transitions for panels

### Responsive Design
- Works on desktop, tablet, and mobile
- Sidebar navigation adapts to screen size
- Tables scroll horizontally on small screens
- Touch-friendly interface

### Bilingual UI
- Full support for English and Hebrew
- Automatic RTL layout for Hebrew
- Localized date and number formats
- All tooltips and labels translated

---

## 💡 Tips & Tricks

### Player Photo Upload
1. **Drag & Drop**: Drag an image directly onto the circular photo area
2. **Click to Upload**: Click the photo area to open file browser
3. **Supported Formats**: JPG and PNG only
4. **Size Limit**: Maximum 2MB file size
5. **Preview**: Photo displays immediately after upload
6. **Persistence**: Photo is saved in browser and persists across sessions

### Video Management
1. **YouTube Tips**: 
   - Copy the full URL from your browser
   - Works with shortened youtu.be links
   - Thumbnail appears automatically within seconds

2. **File Upload Tips**:
   - Use MP4 format for best compatibility
   - Name your files descriptively before uploading
   - Keep file sizes reasonable for performance

3. **Organization**:
   - Use clear labels (e.g., "Goal 1", "Assist", "Key Pass")
   - Add timestamps in labels (e.g., "Goal - 23'")
   - Group similar videos together

### Data Entry Best Practices
1. Fill in all required fields (marked with validation)
2. Enter accurate opponent names (can add new teams)
3. Use the rating selector for half-point precision
4. Add detailed notes for future reference
5. Select multiple positions if player moved during match
6. Let the system auto-calculate involvement percentage

### Navigation
- Use sidebar menu for main navigation
- Dashboard is your home base
- Data Entry opens as a sliding panel from any page
- Use browser back/forward buttons (they work!)

---

## 🔧 Troubleshooting

### YouTube Thumbnail Not Appearing
- Check if the URL is correct
- Make sure it's a public YouTube video
- Wait a few seconds for automatic detection
- Try refreshing the page

### Photo Upload Issues
- Ensure file is JPG or PNG format
- Check file size is under 2MB
- Try a different image
- Clear browser cache if problems persist

### Data Not Saving
- Check that all required fields are filled
- Look for validation error messages
- Ensure you click "Save" button
- Data is stored in browser localStorage

### Layout Issues
- Refresh the page
- Clear browser cache
- Check if browser is up to date
- Try a different browser (Chrome, Firefox, Safari)

---

## 🌐 Browser Support

**Recommended Browsers:**
- Google Chrome 90+
- Mozilla Firefox 88+
- Safari 14+
- Microsoft Edge 90+

**Features:**
- ✅ Full CSS custom properties support
- ✅ Modern JavaScript ES6+
- ✅ Local storage for persistence
- ✅ Drag & drop API
- ✅ File upload API

---

## 📊 Data Privacy

**Local Storage:**
- All data is stored locally in your browser
- No data is sent to external servers
- Player photos are stored as base64 strings
- Match data remains on your device
- Clear browser data to reset everything

**Video Uploads:**
- Uploaded files create temporary URLs
- Videos are not stored permanently
- YouTube links only store the URL
- No video content is uploaded anywhere

---

## 🎯 Future Features

Coming soon:
- Video playback within the app
- Advanced filtering and search
- Custom club colors and branding
- PDF report generation
- Cloud sync and backup
- Mobile app version

---

## 📞 Support

For questions, issues, or feature requests, please refer to the system documentation or contact your development team.

**Current Version:** 1.0.0
**Last Updated:** November 2025

---

## 🏆 Enjoy Tracking Your Performance!

The OR BENDA Player Performance Tracker is now fully equipped with:
- ✨ Premium gold theme
- 🎥 Multiple video uploads with auto thumbnails
- ✏️ Editable player profile
- 📊 Comprehensive statistics tracking
- 🌍 Bilingual support (English/Hebrew)
- 📱 Responsive design

Start adding matches, uploading videos, and tracking your journey to becoming a better player!
