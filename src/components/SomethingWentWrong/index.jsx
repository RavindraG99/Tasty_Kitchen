import './index.css'

const SomethingWentWrong = ({onRetry}) => (
  <div className="something-wrong-container">
    <img
      src="/images/error-view.svg"
      alt="something went wrong"
      className="something-wrong-img"
    />
    <h2 className="something-wrong-heading">Oops! Something Went Wrong</h2>
    <p className="something-wrong-text">
      We are having some trouble processing your request. Please try again.
    </p>
    {onRetry && (
      <button type="button" className="retry-btn" onClick={onRetry}>
        Try Again
      </button>
    )}
  </div>
)

export default SomethingWentWrong
