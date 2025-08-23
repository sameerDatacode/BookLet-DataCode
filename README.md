# 📚 Booklet Website

A web application built with **Vite + React + Redux** that allows users to manage their personal collection of books.  
You can **add books**, **add chapters inside each book**, and **track reading progress** for every chapter.

---

## 🚀 Features

- 📖 **Add Books** – Create your own digital library.
- 📑 **Add Chapters** – Organize chapters inside each book.
- ✅ **Track Progress** – Mark chapters as completed and monitor overall book progress.
- 🗑 **Delete Chapters** – Remove unwanted chapters from a book.
- ✏️ **Update Chapter Details** – Edit chapter name or progress status.
- 📊 **Progress Overview** – See how much of a book you’ve finished.
- ⚡ **Fast & Lightweight** – Built with **Vite** for blazing-fast development.

---

## 🖼️ Screenshots

> Replace the below placeholders with actual screenshots from your project.

### 📌 Home / Book List Page
![Book List Screenshot](./screenshots/book-list.png)

### 📌 Add Chapter Modal
![Add Chapter Screenshot](./screenshots/add-chapter.png)

### 📌 Progress Tracking
![Progress Screenshot](./screenshots/progress.png)

---

## 🎥 Demo

🔗 Live Demo: [Click Here](https://boolet.netlify.app/)  

---

## 🛠️ Tech Stack

- **Frontend:** React, Redux, SCSS
- **Build Tool:** Vite
- **State Management:** Redux Toolkit
- **Styling:** SCSS + Reactstrap

---

## 📂 Project Structure

```bash
booklet-website/
│── src/
│   ├── assets/        # Images & SCSS files
│   ├── components/    # Reusable UI components
│   ├── pages/         # Pages like BookList, ChapterList
│   ├── redux/         # Redux slices (bookSlice.js)
│   ├── App.jsx        # Main app component
│   └── main.jsx       # Entry point
│── public/            # Static assets
│── package.json
│── vite.config.js
│── README.md
```

---

## ⚙️ Getting Started

Follow these steps to run the project locally:

### 1. Clone the repository
```bash
git clone https://github.com/sameerDatacode/BookLet-DataCode
cd Booklet-Datacode
```
### 2. Install Dependencies
```bash
npm i
```
### 3. Run developement server
```bash
npm run dev
```
The app will be available at : http://localhost:5173

### 4. Build for production
```bash
npm run build
```
### 5. Preview production build
```bash
npm run preview
```
---
## 📌Usage

- Add a new book from the Book List Page.

- Open the book and add chapters.

- Track your reading by marking chapters as completed.

- View overall progress for each book.

