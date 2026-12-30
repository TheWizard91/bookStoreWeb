/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import "../../css/globals.css";

import Books from "./books";
import LoadingIndicator from "../../helpers/loadingindicator";
import useBooks from "../../hooks/usebooks";

const MyLibrary = () => {
  /**
   * pre:---.
   * post: Display the number of books in your library.
   */

  const {books, setBooks, loadingState} = useBooks({booksPath:"../../../fulllibraryofbooks.json"});

  if (loadingState !== "loading") {
    return <LoadingIndicator loadingState={loadingState} />
  }

  return (
    <>
      <div id="myLibraryUpperSegment">
          <span id="time-HASH" className="smalltext"><h1>My Library</h1></span>
          <span className="ios-circle">
            <div>
            <div>
              <button className="btn btn-outline-primary" type="button">View All</button>
            </div>
            </div>
          </span>
      </div>

      <div id="booksSegmentForMyLibrary" >
          <Books books={books} />
      </div>
    </>
  )
}

export default MyLibrary;