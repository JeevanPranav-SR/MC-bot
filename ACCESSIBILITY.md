# ♿ Accessibility Features - Ad HC BOT

Ad HC BOT is designed to be fully accessible for users with disabilities, including those who are deaf, mute, or have limited hand mobility.

---

## 🎤 Voice Input (For Mute Users & Hands-Free)

**What it does:**
- Allows users to speak their questions instead of typing
- Perfect for users who cannot type or prefer voice input

**How to use:**
1. Click the **🎤 microphone button** next to the input field
2. Or press **Ctrl+Space** (Windows) or **Cmd+Space** (Mac)
3. Speak your question clearly
4. The bot will automatically convert your speech to text and send it

**Browser Support:**
- ✅ Chrome (Best support)
- ✅ Edge (Best support)
- ⚠️ Firefox (Limited support)
- ❌ Safari (Not supported)

**Tips:**
- Speak clearly and at a normal pace
- Wait for the "Listening..." indicator
- Works best in quiet environments
- Supports Indian English accent

---

## 🔊 Voice Output / Text-to-Speech (For Deaf Users)

**What it does:**
- Reads bot responses aloud
- Perfect for users who are deaf or hard of hearing (when combined with visual text)
- Also helpful for users who prefer audio feedback

**How to use:**
1. Click the **🔊 speaker button** to enable voice output
2. When enabled, all bot responses will be read aloud automatically
3. Click again to disable
4. Press **Escape** to stop current speech

**Features:**
- Uses Indian English accent
- Adjustable speech rate (0.9x normal speed)
- Clear pronunciation
- Can be stopped anytime

**Use Cases:**
- Users who prefer audio feedback
- Multi-tasking (listen while doing other things)
- Learning pronunciation of healthcare terms

---

## ⌨️ Full Keyboard Navigation (For Limited Hand Mobility)

**What it does:**
- Complete control using only keyboard
- No mouse required

**Keyboard Shortcuts:**

| Key | Action |
|-----|--------|
| **Tab** | Navigate between elements |
| **Enter** | Send message |
| **Shift+Enter** | New line in input |
| **Ctrl+Space** | Start voice input |
| **Escape** | Stop speaking |
| **/** | Focus input field |
| **?** | Show accessibility help |

**Navigation:**
- All buttons are keyboard accessible
- Focus indicators are clearly visible
- Logical tab order throughout the interface
- Skip link available (press Tab on page load)

---

## 📱 Screen Reader Support (For Visually Impaired)

**What it does:**
- Full compatibility with screen readers
- Proper ARIA labels and roles
- Live regions for dynamic content

**Compatible Screen Readers:**
- ✅ NVDA (Windows)
- ✅ JAWS (Windows)
- ✅ VoiceOver (Mac/iOS)
- ✅ TalkBack (Android)
- ✅ Narrator (Windows)

**Features:**
- All buttons have descriptive labels
- Status updates are announced
- Chat messages are read in order
- Form fields are properly labeled
- Error messages are announced

---

## 🎯 Visual Accessibility

**High Contrast Mode:**
- Automatically adapts to system high contrast settings
- Clear borders and text
- Sufficient color contrast ratios

**Reduced Motion:**
- Respects user's motion preferences
- Animations can be disabled
- Smooth but not distracting

**Focus Indicators:**
- Clear outline on focused elements
- Visible focus rings
- Easy to see which element is active

---

## 🧠 Cognitive Accessibility

**Clear Interface:**
- Simple, uncluttered design
- Clear labels and instructions
- Consistent navigation

**Error Handling:**
- Clear error messages
- Helpful suggestions
- No technical jargon

**Help Available:**
- Press **?** key for help
- Click **♿** button for accessibility info
- Tooltips on all interactive elements

---

## 📋 Quick Start Guide for Different Needs

### For Mute Users (Cannot Speak):
1. Use **voice input** (🎤 button or Ctrl+Space)
2. Speak your question
3. Bot will type and respond

### For Deaf Users:
1. All responses are displayed as text
2. Enable **voice output** (🔊) if you want audio (optional)
3. Use visual indicators for status

### For Users Who Cannot Use Hands:
1. Use **voice input** for questions
2. Use **keyboard navigation** (Tab, Enter, etc.)
3. Enable **voice output** to hear responses
4. All features accessible via keyboard

### For Visually Impaired Users:
1. Use **screen reader** (NVDA, JAWS, VoiceOver)
2. Navigate with **keyboard** (Tab, arrows)
3. Enable **voice output** for audio feedback
4. All content is properly labeled

---

## 🔧 Technical Details

### Speech Recognition API
- Uses Web Speech API
- Language: English (India) - `en-IN`
- Continuous: No (stops after speech)
- Interim results: No

### Speech Synthesis API
- Uses Web Speech Synthesis API
- Language: English (India) - `en-IN`
- Rate: 0.9 (slightly slower for clarity)
- Pitch: 1.0 (normal)
- Volume: 1.0 (maximum)

### ARIA Implementation
- `role="application"` on main container
- `role="log"` on chat area
- `role="status"` on status indicators
- `aria-live="polite"` for announcements
- `aria-label` on all interactive elements

### Keyboard Navigation
- Tab order follows visual layout
- Focus management for dynamic content
- Skip links for main content
- Keyboard shortcuts documented

---

## 🐛 Troubleshooting

### Voice Input Not Working?
- **Check browser**: Use Chrome or Edge
- **Check microphone**: Allow microphone permissions
- **Check connection**: Requires internet for speech recognition
- **Try again**: Click microphone button again

### Voice Output Not Working?
- **Check browser**: Most modern browsers support it
- **Check volume**: Ensure system volume is up
- **Check settings**: Voice output may be disabled
- **Refresh page**: Sometimes helps reset

### Screen Reader Not Reading?
- **Check compatibility**: Use supported screen reader
- **Check settings**: Ensure screen reader is active
- **Check focus**: Ensure element is focused
- **Try refresh**: Reload the page

### Keyboard Navigation Issues?
- **Check focus**: Look for blue outline
- **Use Tab**: Navigate with Tab key
- **Check shortcuts**: See keyboard shortcuts above
- **Try different browser**: Some browsers handle differently

---

## 📞 Support

If you encounter accessibility issues:

1. **Check this guide** first
2. **Try different browser** (Chrome recommended)
3. **Check browser settings** for accessibility options
4. **Report issues** with details about:
   - Your browser and version
   - Your screen reader (if used)
   - What you were trying to do
   - What happened instead

---

## ✅ WCAG Compliance

Ad HC BOT aims for **WCAG 2.1 Level AA** compliance:

- ✅ **Perceivable**: Text alternatives, captions, sufficient contrast
- ✅ **Operable**: Keyboard accessible, no seizures, navigable
- ✅ **Understandable**: Readable, predictable, input assistance
- ✅ **Robust**: Compatible with assistive technologies

---

## 🎉 Features Summary

| Feature | For | How to Use |
|---------|-----|------------|
| 🎤 Voice Input | Mute users, hands-free | Click 🎤 or Ctrl+Space |
| 🔊 Voice Output | Audio feedback | Click 🔊 to toggle |
| ⌨️ Keyboard Nav | Limited mobility | Use Tab, Enter, shortcuts |
| 📱 Screen Reader | Visually impaired | Use NVDA, JAWS, VoiceOver |
| 🎯 High Contrast | Low vision | System settings |
| 📋 Clear Labels | All users | Built-in |

---

**Ad HC BOT is committed to making healthcare information accessible to everyone!** ♿❤️



