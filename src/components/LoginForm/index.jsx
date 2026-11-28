import {useState} from 'react'
import {Navigate, useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const navigate = useNavigate()
  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmitSuccess = token => {
    Cookies.set('jwt_token', token, {expires: 30})
    navigate('/', {replace: true})
  }

  const onSubmitFailure = message => {
    setShowSubmitError(true)
    setErrorMsg(message)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    setIsSubmitting(true)
    setShowSubmitError(false)

    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg)
      }
    } catch {
      onSubmitFailure('Unable to connect. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="login-page-container">
      <div className="login-form-section">
        <div className="login-mobile-image-wrapper">
          <img
            src="/images/login-hero.jpg"
            alt="website login"
            className="login-mobile-image"
          />
        </div>
        <form className="login-form-card" onSubmit={onSubmitForm}>
          <div className="login-logo-container">
            <img
              src="/images/logo.svg"
              alt="website logo"
              className="login-website-logo"
            />
            <h1 className="login-brand-title">Tasty Kitchens</h1>
          </div>
          <h2 className="login-heading">Login</h2>

          <div className="input-group">
            <label htmlFor="username" className="input-label">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              className="login-input"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Username"
              autoComplete="username"
            />
          </div>

          <div className="input-group">
            <label htmlFor="password" className="input-label">
              PASSWORD
            </label>
            <input
              id="password"
              type="password"
              className="login-input"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
            />
          </div>

          {showSubmitError && <p className="login-error-msg">{errorMsg}</p>}

          <button
            type="submit"
            className="login-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>

      <div className="login-desktop-image-section">
        <img
          src="/images/login-hero.jpg"
          alt="website login"
          className="login-desktop-image"
        />
      </div>
    </div>
  )
}

export default LoginForm
