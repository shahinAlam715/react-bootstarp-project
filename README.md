
# 🎓 IT Training Company Landing Page

A modern and responsive landing page for an IT training company, built with React and Bootstrap. This project showcases courses, services, and company information with a clean and professional UI.

## 🚀 Live Demo

👉 https://react-bootstarp-project.vercel.app/


## 🛠️ Tech Stack

* HTML5
* CSS3
* JavaScript (ES6+)
* React JS (v19)
* Vite
* Bootstrap 5
* React Bootstrap
* React Router DOM
* React Icons

## ✨ Features

* 🏠 Attractive Landing Page Design
* 📚 Course / Training Section
* 👨‍🏫 Instructor / Team Section
* 📞 Contact Section
* 🔀 Client-side Routing (React Router)
* 📱 Fully Responsive (Mobile, Tablet, Desktop)
* ⚡ Fast performance with Vite
* 🎨 Clean UI using Bootstrap

## 📂 Project Structure

```id="lpcode1"
src/
 ├── components/
 ├── pages/
 ├── assets/
 ├── routes/
 ├── App.jsx
 └── main.jsx
```

## ⚙️ Installation & Setup

```bash id="lpcode2"
git clone https://github.com/your-username/creative-landingpage.git
cd creative-landingpage
npm install
npm run dev
```

## 📌 Scripts

```bash id="lpcode3"
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🎯 Project Purpose

* Build a professional landing page UI
* Practice React component structure
* Implement responsive design using Bootstrap
* Learn routing with React Router

## 🔄 Routing Example

```jsx id="lpcode4"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to fork this repository and submit a pull request.

## 📧 Contact

Your Name : Md. Shahin Alam
GitHub: https://github.com/shahinAlam715
