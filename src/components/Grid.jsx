import React from "react";

const RATING_MAP = {
  One: 1,
  Two: 2,
  Three: 3,
  Four: 4,
  Five: 5,
};

function StarRating({ rating }) {
  const count = RATING_MAP[rating] || 0;
  return (
    <div className="flex justify-center gap-0.5 mb-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= count ? "text-amber-400" : "text-gray-300"}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function AvailabilityBadge({ availability }) {
  const inStock = availability?.toLowerCase().includes("in stock");
  return (
    <span
      className={`text-xs font-medium px-2 py-0.5 rounded-full ${
        inStock
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-600"
      }`}
    >
      {inStock ? "In Stock" : "Out of Stock"}
    </span>
  );
}

function BookCard({ book }) {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div>
        <h3
          className="text-gray-900 font-semibold text-sm leading-snug mb-3 line-clamp-2 min-h-[40px]"
          title={book.title}
        >
          {book.title}
        </h3>
        <StarRating rating={book.rating} />
      </div>

      <div className="mt-3 flex flex-col items-center gap-2">
        <AvailabilityBadge availability={book.availability} />

        <p className="text-2xl font-bold text-gray-900">{book.price}</p>

        <a
          href={book.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full text-center mt-1 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-sm font-medium py-2 px-4 rounded-xl transition-all duration-150"
        >
          View Book →
        </a>
      </div>
    </div>
  );
}

function Grid({ listings }) {
  if (!listings || listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <span className="text-5xl mb-4">📚</span>
        <p className="text-lg font-medium">No books found</p>
        <p className="text-sm">Try scraping again</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mt-6">
      {listings.map((book, index) => (
        <BookCard key={index} book={book} />
      ))}
    </div>
  );
}

export default Grid;

// import React from "react";

// function Grid({ listings }) {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
//       {listings?.map((listing, index) => (
//         <div
//           key={index}
//           className="border border-gray-300 rounded-lg p-4 text-center"
//         >
//           <h3 className="text-blue-950 text-lg font-semibold mb-2">
//             {listing.title}
//           </h3>
//           <p className="text-gray-600">{listing.price}</p>
//           <a
//             href={listing.link}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="inline-block mt-2 text-blue-500 hover:underline"
//           >
//             View Listing
//           </a>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Grid;