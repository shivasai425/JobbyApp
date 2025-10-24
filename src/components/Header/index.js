import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class Header extends Component {
  handleLogout = () => {
    const {history} = this.props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  render() {
    return (
      <div className="headerMainCont">
        <ul className="headerMainContUl">
          <li>
            <Link to="/" style={{textDecoration: 'none', width: '7%'}}>
              <img
                src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
                alt="website logo"
                className="headerLogo"
              />
            </Link>
          </li>
          <li>
            <Link to="/" className="homeLink">
              Home
            </Link>
            <Link to="/jobs" className="homeLink">
              Jobs
            </Link>
          </li>

          <li>
            <button
              className="logoutBtn"
              type="button"
              onClick={this.handleLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    )
  }
}

export default withRouter(Header)
