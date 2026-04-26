"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const bgImage =
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c";

  return (
    <div className="min-h-screen text-white bg-linear-to-r from-blue-500 via-purple-500 to-pink-500">
      <nav className="flex justify-between p-4 bg-black/40">
        <h1>Agency</h1>
        <div className="space-x-4">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("contact")}>Contact</button>
        </div>
      </nav>

      {page === "home" && (
        <div
          className="h-[70vh] flex flex-col justify-center items-center bg-cover"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <h1 className="text-4xl font-bold">
            We Build Digital Solutions
          </h1>
          <p>Grow your business</p>
        </div>
      )}

      {page === "about" && (
        <div className="p-6 text-center">
          <p>We create modern apps</p>
        </div>
      )}

      {page === "contact" && (
        <div className="p-6 text-center">
          <p>af172256@gmail.com</p>
        </div>
      )}

      <footer className="text-center p-4 bg-black/40">© 2026</footer>
    </div>
  );
}