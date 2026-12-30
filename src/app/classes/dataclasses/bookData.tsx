export class BookData {
    id: number;
    title: string
    author: string;
    publicationYear: number | string;
    genres: string[];
    description: string;
    coverImage: string;
    longDescription: string;
    localCoverImagePath: string;
    stockCoverImagePath: string;
    price: number | string;
    rates: number | string

    constructor (
        id: number,
        title: string,
        author: string,
        publicationYear: number | string,
        genres: string[],
        description: string,
        coverImage: string,
        longDescription: string,
        localCoverImagePath: string,
        stockCoverImagePath: string,
        price: number | string,
        rates: number | string) {
            this.id = id;
            this.title = title;
            this.author = author;
            this.publicationYear = publicationYear;
            this.genres = genres;
            this.description = description;
            this.coverImage = coverImage;
            this.longDescription = longDescription;
            this.localCoverImagePath = localCoverImagePath;
            this.stockCoverImagePath = stockCoverImagePath;
            this.price = price;
            this.rates = rates
        }
}