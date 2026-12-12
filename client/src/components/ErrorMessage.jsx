function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <p>Something went wrong!</p>
      <span>{message}</span>
    </div>
  );
}

export default ErrorMessage;
