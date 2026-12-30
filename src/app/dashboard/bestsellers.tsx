/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
import "../../css/globals.css";

import Image from "next/image"

import Books from "./books";
import LoadingIndicator from "../../helpers/loadingindicator";
import useBooks from "../../hooks/usebooks";
import { HeartIcon } from "./icons/hearticon"

const BestSellers = () => {
    
    /**
     * pre:---.
     * post: Display bestseller books.
     */

    // Receiving the books and loading state.
    const {books, setBooks, loadingState} = useBooks({booksPath:"../../../fulllibraryofbooks.json"});// the path is right under the public folder (above src)
    console.log("books: "+JSON.stringify(books))

    if (loadingState !== "loading") {
      return <LoadingIndicator loadingState={loadingState} />
    }

    return (
        <>
            <div id="bestSellerLowerSegment" className="">
                <span id="time-HASH" className="smalltext"><h1>Best Sellers</h1></span>
                <span className="ios-circle">
                    <div>
                        <button className="btn btn-outline-primary" type="button">See More</button>
                    </div>
                </span>
            </div>

            <div id="booksSegmentForBestSellerBooks" >
                <Books books={books} />
            </div>
        </> 
    )
}

export default BestSellers;