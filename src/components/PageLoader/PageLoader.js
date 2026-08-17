function PageLoader() {
  return (
    <div className="page-loader" aria-label="Loading" role="status">
      <div className="dot-loader" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export default PageLoader;
