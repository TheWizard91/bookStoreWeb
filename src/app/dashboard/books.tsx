import { useEffect, useState } from "react";
import Book, { type LibraryBook } from "./book";

const Books = ({ books }: { books: LibraryBook[] }) => {
    const [booksPerPage, setBooksPerPage] = useState(3);
    const [first, setFirst] = useState(0);

    useEffect(() => {
        const portrait = window.matchMedia("(orientation: portrait)");
        const update = () => {
            setBooksPerPage(portrait.matches ? 3 : 8);
            setFirst(0);
        };

        update();
        portrait.addEventListener("change", update);
        return () => portrait.removeEventListener("change", update);
    }, []);

    const visibleBooks = books.slice(first, first + booksPerPage);

    return (
        <div className="book-row">
            <button
                type="button"
                className="btn btn-outline-primary"
                aria-label="Previous books"
                disabled={first === 0}
                onClick={() => setFirst(Math.max(0, first - booksPerPage))}
            >
                ‹
            </button>

            <div
                className="book-covers"
                style={{ gridTemplateColumns: `repeat(${booksPerPage}, minmax(0, 1fr))` }}
            >
                {visibleBooks.map((book) => (
                    <Book key={book.id} book={book} />
                ))}
            </div>

            <button
                type="button"
                className="btn btn-outline-primary"
                aria-label="Next books"
                disabled={first + booksPerPage >= books.length}
                onClick={() => setFirst(first + booksPerPage)}
            >
                ›
            </button>
        </div>
    );
};

export default Books;