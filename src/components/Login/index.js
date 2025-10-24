import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', isLoggedin: true, errMsg: ''}

  handleSubmit = event => {
    event.preventDefault()
    this.handleLogin()
  }

  onSubmitSuccess = data => {
    const {history} = this.props
    const token = data.jwt_token
    this.setState({isLoggedin: true})
    Cookies.set('jwt_token', token, {expires: 30, path: '/'})
    history.replace('/')
  }

  onSubmitFailure = () => {
    this.setState({isLoggedin: false})
  }

  handleLogin = async () => {
    console.log('handle login called')
    const {username, password} = this.state
    const user = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(user),
    }

    const response = await fetch(url, options)

    if (response.status === 200) {
      console.log('API Call success')
      const data = await response.json()
      this.onSubmitSuccess(data)
    } else {
      console.log('API Call Failed')
      const data = await response.json()
      this.setState({errMsg: data.error_msg})
      this.onSubmitFailure()
    }
  }

  render() {
    const {username, password, isLoggedin, errMsg} = this.state
    const token = Cookies.get('jwt_token')
    if (token) {
      return <Redirect to="/" />
    }

    return (
      <div className="loginMainCont">
        <form className="loginForm" onSubmit={this.handleSubmit}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="logoImg"
          />
          <div className="usernameInputCont">
            <label
              htmlFor="username"
              style={{
                color: '#ffffff',
                fontSize: '15px',
                marginBottom: '12px',
                fontFamily: 'Roboto',
              }}
            >
              USERNAME
            </label>
            <input
              id="username"
              className="usernameInput"
              type="text"
              placeholder="Username"
              value={username}
              onChange={event => {
                this.setState({username: event.target.value})
              }}
            />
          </div>
          <div className="usernameInputCont">
            <label
              htmlFor="password"
              style={{
                color: '#ffffff',
                fontSize: '15px',
                marginBottom: '12px',
                fontFamily: 'Roboto',
              }}
            >
              PASSWORD
            </label>
            <input
              id="password"
              className="usernameInput"
              type="password"
              placeholder="Password"
              value={password}
              onChange={event => {
                this.setState({password: event.target.value})
              }}
            />
          </div>
          <button type="submit" className="loginBtn">
            Login
          </button>
          {!isLoggedin && <p className="loginErrMsg">{errMsg}</p>}
        </form>
      </div>
    )
  }
}

export default Login
