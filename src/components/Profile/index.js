import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

const status = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failed: 'FAILED',
}

class Profile extends Component {
  state = {profileData: {}, apiStatus: status.inProgress}

  componentDidMount() {
    this.getProfileDetails()
  }

  getProfileDetails = async () => {
    this.setState({apiStatus: status.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    if (!jwtToken) {
      const {history} = this.props
      history.replace('/login')
    } else {
      const url = 'https://apis.ccbp.in/profile'
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      }
      const response = await fetch(url, options)
      if (response.status === 200) {
        const data = await response.json()
        const profileDetails = data.profile_details
        const newProfileData = {
          name: profileDetails.name,
          profileImageUrl: profileDetails.profile_image_url,
          shortBio: profileDetails.short_bio,
        }
        this.setState({
          profileData: newProfileData,
          apiStatus: status.success,
        })
      } else {
        this.setState({apiStatus: status.failed})
      }
    }
  }

  successView = () => {
    const {profileData} = this.state
    const {name, profileImageUrl, shortBio} = profileData

    return (
      <div className="profile_cont">
        <img src={profileImageUrl} alt="profile" className="profileImg" />
        <h1 className="profile_name">{name}</h1>
        <p className="profile_bio">{shortBio}</p>
      </div>
    )
  }

  failureView = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '25vh',
      }}
    >
      <button
        className="profileRetryBtn"
        onClick={this.getProfileDetails}
        type="button"
      >
        Retry
      </button>
    </div>
  )

  progressView = () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '25vh',
      }}
    >
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  render() {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case 'SUCCESS':
        return this.successView()
      case 'FAILED':
        return this.failureView()
      default:
        return this.progressView()
    }
  }
}

export default Profile
