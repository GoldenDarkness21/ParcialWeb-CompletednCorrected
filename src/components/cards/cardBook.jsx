const CardBook = ({book}) => {

    return (
    <>
        <p>{book.author_name}</p>
        <p>{book.ebook_access}</p>
        <p>{book.first_publish_year}</p>
    </>
    )
}

export default CardBook;