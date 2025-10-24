import {Component} from 'react'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Loader from 'react-loader-spinner'
import JobItem from '../JobItem'
import Header from '../Header'
import Filter from '../Filter'
import Profile from '../Profile'
import SalaryFilter from '../SalaryFilter'
import './index.css'

const status = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failed: 'FAILED',
}

class Jobs extends Component {
  state = {
    employementType: [],
    minimumPackage: '',
    searchInput: '',
    jobResult: [],
    apiStatus: status.inProgress,
  }

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: status.inProgress})
    const {employementType, minimumPackage, searchInput} = this.state

    const token = Cookies.get('jwt_token')
    if (!token) {
      const {history} = this.props
      history.replace('/login')
    } else {
      const url = `https://apis.ccbp.in/jobs?employment_type=${employementType.join(
        ',',
      )}&minimum_package=${minimumPackage}&search=${searchInput}`

      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

      const response = await fetch(url, options)

      if (response.status === 200) {
        const data = await response.json()
        this.setState({jobResult: data.jobs, apiStatus: status.success})
      } else {
        this.setState({apiStatus: status.failed})
      }
    }
  }

  updateEmploymentType = id => {
    const {employementType} = this.state
    if (employementType.includes(id)) {
      const updatedType = employementType.filter(item => item !== id)
      this.setState({employementType: updatedType}, this.getJobDetails)
    } else {
      this.setState(
        prevState => ({
          employementType: [...prevState.employementType, id],
        }),
        this.getJobDetails,
      )
    }
  }

  updateSalary = id => {
    this.setState({minimumPackage: id}, this.getJobDetails)
  }

  renderLoader = () => (
    <div className="loaderCont">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  renderFailureView = () => (
    <div className="noResultsCont">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobFailureImg"
      />
      <h1 className="jobFailureHeading">Oops! Something Went Wrong</h1>
      <p className="jobFailureDesc">
        We cannot seem to find the page you are looking for.
      </p>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <button
          type="button"
          className="profileRetryBtn"
          onClick={this.getJobDetails}
        >
          Retry
        </button>
      </div>
    </div>
  )

  renderSuccessView = () => {
    const {jobResult} = this.state

    return jobResult.length === 0 ? (
      <div className="noJobsCont">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
          alt="no jobs"
          className="noJobsImg"
        />
        <h1 className="noJobsHeading">No Jobs Found</h1>
        <p className="noJobsDesc">
          We could not find any jobs. Try other filters.
        </p>
      </div>
    ) : (
      <div className="jobItemCont">
        <ul className="jobList">
          {jobResult.map(job => (
            <JobItem key={job.id} item={job} />
          ))}
        </ul>
      </div>
    )
  }

  renderJobs = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case 'SUCCESS':
        return this.renderSuccessView()
      case 'FAILED':
        return this.renderFailureView()
      default:
        return this.renderLoader()
    }
  }

  updateSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {salaryRange, jobType} = this.props
    const {minimumPackage} = this.state

    return (
      <div className="jobsMainCont">
        <Header />
        <div className="jobsCont">
          <div className="profile_filter_cont">
            <Profile />
            <hr className="horizontalLine" />
            <h1 className="employementTypeHeading">Type Of Employment</h1>
            <ul style={{listStyle: 'none', paddingLeft: '0px'}}>
              {jobType.map(type => (
                <Filter
                  key={type.employmentTypeId}
                  jobType={type}
                  updateEmploymentType={this.updateEmploymentType}
                />
              ))}
            </ul>
            <hr className="horizontalLine" />
            <h1 className="employementTypeHeading">Salary Range</h1>
            <ul style={{listStyle: 'none', paddingLeft: '0px'}}>
              {salaryRange.map(type => (
                <SalaryFilter
                  key={type.salaryRangeId}
                  salaryType={type}
                  updateSalary={this.updateSalary}
                  checked={minimumPackage === type.salaryRangeId}
                />
              ))}
            </ul>
          </div>
          <div className="searchJobsCont">
            <div className="searchCont">
              <input
                type="search"
                className="searchInput"
                placeholder="Search"
                onChange={this.updateSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="searchBtn"
                onClick={this.getJobDetails}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobs()}
          </div>
        </div>
      </div>
    )
  }
}

export default Jobs
