import React, { useState, useEffect, useMemo } from "react";

function QuoteComponent({ count }) {
  const quotes = useMemo(() => [
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
    { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
    { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  ], []);

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const randomQuote = quotes[randomIndex];
    setQuote(`${randomQuote.text} — ${randomQuote.author}`);
  }, [count, quotes]);

  return (
    <div>
      <h2>Motivation Quote</h2>
      <p>{quote}</p>
    </div>
  );
}

export default QuoteComponent;
