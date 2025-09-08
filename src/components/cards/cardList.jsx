import CardBook from "./cardBook";

const CardList = ({books}) => {

    return(
        <>
            {books.map((book) => 
            <CardUser user={book} key={book.id}/>)}
        </>
    )
}

export default CardList;