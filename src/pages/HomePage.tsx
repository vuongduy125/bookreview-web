import React, { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import BookCard from "../components/BookCard";
import Sidebar from "../components/Sidebar";
import axios from "../api/axiosInstance"; 

type Book = {
  id: number;
  title: string;
  authorName: string;
  description: string;
};

const HomePage = () => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
     axios
      .get("/Books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <MainLayout>
      <main className="container mt-4">
        <div className="row">
          <div className="col-lg-9 mb-4">
            <div className="d-flex flex-column gap-3">
              {books.map((book) => (
                <BookCard key={book.id} {...book} />
              ))}
            </div>
          </div>
          <div className="col-lg-3">
            <Sidebar />
          </div>
        </div>
      </main>
    </MainLayout>
  );
};

export default HomePage;
