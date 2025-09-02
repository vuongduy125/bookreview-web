import React from "react";

const Sidebar = () => (
  <>
    <div className="mb-4">
      <h6>Latest Reviews</h6>
      <ul className="list-group">
        <li className="list-group-item">The Hobbit</li>
        <li className="list-group-item">Sapiens</li>
        <li className="list-group-item">The Alchemist</li>
      </ul>
    </div>
    <div>
      <h6>Browse by Rating</h6>
      <ul className="list-group">
        <li className="list-group-item">★★★★★ (10 books)</li>
        <li className="list-group-item">★★★★☆ (5 books)</li>
        <li className="list-group-item">★★★☆☆ (3 books)</li>
      </ul>
    </div>
  </>
);

export default Sidebar;
