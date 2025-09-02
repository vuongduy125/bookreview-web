import React from "react";
import axios from "axios";

type BookCardProps = {
  title: string;
  authorName: string;
  description: string;
};

const BookCard = ({ title, authorName, description }: BookCardProps) => (
  <div className="book-card">
    <div className="book-title">{title}</div>
    <div className="text-muted small">{authorName}</div>
    <div className="text-secondary small">{description}</div>
  </div>
);

export default BookCard;
