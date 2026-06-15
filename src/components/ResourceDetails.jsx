function ResourceDetails({ book }) {
  return (
    <div>
      <h2>{book.title}</h2>
      <p>{book.author}</p>
      <p>{book.category}</p>
      <p>{book.description}</p>
    </div>
  );
}

export default ResourceDetails;