import React, { useState } from "react";
import "./css/SearchBar.css";

import places from "../data/places"; // if you have places.js in data folder

export default function SearchBar({ onSearch }) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  function handleFromInput(value) {
    setFrom(value);
    showSuggestions(value);
  }

  function handleToInput(value) {
    setTo(value);
    showSuggestions(value);
  }

  function showSuggestions(value) {
    if (!value.trim()) {
      setSuggestions([]);
      return;
    }

    const filtered = places.filter((p) =>
      p.toLowerCase().startsWith(value.toLowerCase())
    );

    setSuggestions(filtered);
  }

  function pickSuggestion(value, type) {
    if (type === "from") setFrom(value);
    if (type === "to") setTo(value);
    setSuggestions([]);
  }

  function handleSearch() {
    if (!from || !to || !date) {
      alert("Please fill all fields");
      return;
    }
    onSearch({ from, to, date });
  }

  return (
    <div className="searchBar-container">
      {/* FROM */}
      <div className="input-wrapper">
        <input
          type="text"
          placeholder="From"
          value={from}
          onChange={(e) => handleFromInput(e.target.value)}
        />

        {suggestions.length > 0 && (
          <div className="suggestion-box">
            {suggestions.map((s, i) => (
              <p key={i} onClick={() => pickSuggestion(s, "from")}>
                {s}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* TO */}
      <div className="input-wrapper">
        <input
          type="text"
          placeholder="To"
          value={to}
          onChange={(e) => handleToInput(e.target.value)}
        />

        {suggestions.length > 0 && (
          <div className="suggestion-box">
            {suggestions.map((s, i) => (
              <p key={i} onClick={() => pickSuggestion(s, "to")}>
                {s}
              </p>
            ))}
          </div>
        )}
      </div>

      {/* DATE */}
      <input
        type="date"
        className="date-input"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {/* SEARCH BTN */}
      <button className="search-btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}
