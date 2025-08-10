# 💰 Bill Splitter with Email Notification

A modern, user-friendly web application that allows you to split bills among multiple people and automatically send each person their share via email — powered by **EmailJS**.  
Perfect for friends, families, and groups who want quick and hassle-free bill splitting.

---

## 🚀 Features
- ✨ **Add Multiple Participants** – No limit on how many people you can split the bill with.
- ⚡ **Automatic Share Calculation** – Each person's share is calculated instantly.
- 📧 **Email Notifications** – Personalized email is sent to each participant with their exact amount.
- 📱 **Responsive Design** – Works smoothly on desktop and mobile devices.
- 🌐 **No Backend Required** – Entirely client-side using EmailJS.

---

## 🛠 Technologies Used
- 🏗 **HTML5** – Structure of the app
- 🎨 **CSS3** – Styling & layout
- 🧠 **JavaScript (Vanilla)** – Core logic and DOM manipulation
- 📡 **EmailJS API** – Email sending without server-side code


---

## 📧 EmailJS Setup
To enable the email sending feature:

1. Create an account at [EmailJS](https://www.emailjs.com/).  
2. Create an **Email Service** and an **Email Template**.  
3. Get your **Service ID**, **Template ID**, and **Public Key** from EmailJS Dashboard.  
4. Replace placeholders in `script.js`:
   ```javascript
   emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams, "YOUR_PUBLIC_KEY")
   ```
5. Test by sending an email to yourself.

---


## 🖥 How to Run Locally
1. **Clone the repository**
   ```bash
   git clone https://github.com/Mansimran10/BillSpliterWithEmailNotification.git
   ```
2. Open the folder in VS Code or your preferred editor.
3. Run the app by simply opening index.html in your browser.
4. Enter emails, and the bill amount,tip percentage and number of people.
5. Click Send Emails — done!-✅

---

## 🔮 Future Enhancements
- 💱 Currency selection (₹, $, €, etc.)
- 📊 Option to split by custom amounts (not equally)
- 🗂 Bill history & export as PDF
- 🌙 Dark mode

---

## 👩‍💻 Author
**Mansimran Kaur**  
📧 Email: [mansimran1414@gmail.com](mailto:mansimran1414@gmail.com)  
💼 GitHub: [Mansimran10](https://github.com/Mansimran10)
