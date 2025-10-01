import { useState } from "react";
import "./styles.css";

const quotes = [
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "Get busy living or get busy dying.", author: "Stephen King" },
  { text: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
  { text: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
  { text: "In the end, we will remember not the words of our enemies, but the silence of our friends.", author: "Martin Luther King Jr." },
  { text: "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.", author: "Ralph Waldo Emerson" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Life is really simple, but we insist on making it complicated.", author: "Confucius" },
  { text: "Do not go where the path may lead, go instead where there is no path and leave a trail.", author: "Ralph Waldo Emerson" },
  { text: "In three words I can sum up everything I've learned about life: it goes on.", author: "Robert Frost" },
  { text: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "If you want to live a happy life, tie it to a goal, not to people or things.", author: "Albert Einstein" },
  { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu" },
  { text: "That which does not kill us makes us stronger.", author: "Friedrich Nietzsche" },
  { text: "Keep your face always toward the sunshine—and shadows will fall behind you.", author: "Walt Whitman" },
  { text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "You must be the change you wish to see in the world.", author: "Mahatma Gandhi" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Keep your eyes on the stars, and your feet on the ground.", author: "Theodore Roosevelt" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Hardships often prepare ordinary people for an extraordinary destiny.", author: "C.S. Lewis" },
  { text: "Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.", author: "Christian D. Larson" },
  { text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.", author: "Ralph Waldo Emerson" },
  { text: "The best revenge is massive success.", author: "Frank Sinatra" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "To live is the rarest thing in the world. Most people exist, that is all.", author: "Oscar Wilde" },
  { text: "Do not wait to strike till the iron is hot; but make it hot by striking.", author: "William Butler Yeats" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "An unexamined life is not worth living.", author: "Socrates" },
  { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "The only person you are destined to become is the person you decide to be.", author: "Ralph Waldo Emerson" },
  { text: "Go confidently in the direction of your dreams. Live the life you have imagined.", author: "Henry David Thoreau" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "What we achieve inwardly will change outer reality.", author: "Plutarch" },
  { text: "The best way out is always through.", author: "Robert Frost" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" }, 
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "The harder the conflict, the greater the triumph.", author: "George Washington" },
  { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
  { text: "You are braver than you believe, stronger than you seem, and smarter than you think.", author: "A.A. Milne" },
  { text: "Be who you are and be proud to be you.", author: "Stabat Mater"},
  { text: "In the end, we only regret the chances we didn't take.", author: "Lewis Carroll" },
  { text: "The best dreams happen when you're awake.", author: "Cherie Gilderbloom" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Happiness is not by chance, but by choice.", author: "Jim Rohn" },
  { text: "The only way to achieve the impossible is to believe it is possible.", author: "Charles Kingsleigh" },
  { text: "You are enough just as you are.", author: "Meghan Markle" },
  { text: "Difficulties in life are intended to make us better, not bitter.", author: "Dan Reeves" },
  { text: "The best preparation for tomorrow is doing your best today.", author: "H. Jackson Brown Jr." },  
  { text: "Love me, Hate me, but you will never change me.", author: "Eminem" },
  { text: "Success is not in what you have, but who you are.", author: "Bo Bennett" },
  { text: "You are the artist of your own life. Don't hand the paintbrush to anyone else.", author: "Unknown" },
  { text: "The biggest adventure you can take is to live the life of your dreams.", author: "Oprah Winfrey" },
  { text: "Believe in the magic that is within you.", author: "Unknown" },
  { text: "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.", author: "Roy T. Bennett" },
  { text: "The best way to find yourself is to lose yourself in the service of others.", author: "Mahatma Gandhi" },
  { text: "You are stronger than you think.", author: "Unknown" },
  { text: "The only journey is the one within.", author: "Rainer Maria Rilke" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "Do not let what you cannot do interfere with what you can do.", author: "John Wooden" },
  { text: "The best way to cheer yourself up is to try to cheer somebody else up.", author: "Mark Twain" },
  { text: "You have within you right now, everything you need to deal with whatever the world can throw at you.", author: "Brian Tracy" },
  { text: "The only thing we have to fear is fear itself.", author: "Franklin D. Roosevelt" },
  { text: "Happiness is not a goal; it is a by-product.", author: "Eleanor Roosevelt" },
  { text: "The best way to predict your future is to create it.", author: "Abraham Lincoln" },
  { text: "You are the master of your destiny. You can influence, direct and control your own environment. You can make your life what you want it to be.", author: "Napoleon Hill" },
  { text: "The only real limitation on your abilities is where you place your focus.", author: "Tony Robbins" },  
  { text: "Happiness is not something you postpone for the future; it is something you design for the present.", author: "Jim Rohn" },
  { text: "You are the light of the world. Let your light shine before others that they may see your good deeds and glorify your Father in heaven.", author: "Jesus Christ" },
  { text: "The best way to make your dreams come true is to wake up.", author: "Paul Valery" },
  { text: "You are never too old to set another goal or to dream a new dream.", author: "C.S. Lewis" },
  { text: "Happiness is not a destination, it is a way of life.", author: "Burton Hills" }, 
  { text: "The only person you should try to be better than is the person you were yesterday.", author: "Unknown" },
  { text: "You are the architect of your own life. Build the foundation of your dreams.", author: "Unknown" },
  { text: "The best way to find happiness is to create it.", author: "Unknown" },
  { text: "You are capable of amazing things.", author: "Unknown" },
  { text: "Happiness is not about getting all you want, it is about enjoying all you have.", author: "Unknown" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "You are the author of your own story. Make it a bestseller.", author: "Unknown" },
  { text: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { text: "Vanity upon vanity. All is vanity.", author: "King Solomon" }
];

export default function App() {
  const colors = ["#a0d995", "#ffb6b9", "#b5ead7", "#ffdac1", "#c7ceea", "#f1c0e8", "#e0f7fa"];

  const [bgColor, setBgColor] = useState(randomColor());
  const [quote, setQuote] = useState(randomQuote());

  function randomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
  }

  function randomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
  }

  const getNewQuote = () => {
    setQuote(randomQuote());
    setBgColor(randomColor());
  };

  const { text, author } = quote;
  const tweetURL = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${text}" - ${author}`)}`;

  return (
    <div
      className="app-container"
      style={{
        backgroundColor: bgColor,
        transition: "background-color 0.6s ease"
      }}
    >
      <div id="quote-box" className="quote-box">
        <h2 id="text" className="quote-text">
          “{text}”
        </h2>
        <p id="author" className="quote-author">- {author}</p>

        <div className="button-group">
          <a
            id="tweet-quote"
            href={tweetURL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-tweet"
          >
            Tweet Quote
          </a>
          <button id="new-quote" onClick={getNewQuote} className="btn btn-new">
            New Quote
          </button>
        </div>
      </div>
    </div>
  );
}
