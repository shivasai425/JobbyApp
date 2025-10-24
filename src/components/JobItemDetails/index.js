import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {FaStar, FaExternalLinkAlt} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'
import Header from '../Header'
import './index.css'

const status = {
  success: 'SUCCESS',
  inProgress: 'INPROGRESS',
  failed: 'FAILED',
}

class JobItemDetails extends Component {
  state = {apiStatus: status.inProgress, jobDetailsItem: {}, similarJobs: []}

  componentDidMount() {
    this.getJobItemDetails()
  }

  getJobItemDetails = async () => {
    this.setState({apiStatus: status.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const token = Cookies.get('jwt_token')
    if (!token) {
      const {history} = this.props
      history.replace('/login')
    } else {
      const url = `https://apis.ccbp.in/jobs/${id}`
      const options = {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }

      const response = await fetch(url, options)
      if (response.status === 200) {
        this.setState({apiStatus: status.success})
        const data = await response.json()

        const jobDetails = data.job_details
        const similarJobs = data.similar_jobs
        const newJobDetails = {
          companyLogoUrl: jobDetails.company_logo_url,
          companyWebsiteUrl: jobDetails.company_website_url,
          employmentType: jobDetails.employment_type,
          id: jobDetails.id,
          jobDescription: jobDetails.job_description,
          location: jobDetails.location,
          packagePerAnnum: jobDetails.package_per_annum,
          rating: jobDetails.rating,
          title: jobDetails.title,
          skills: jobDetails.skills,
          lifeAtCompany: jobDetails.life_at_company,
        }

        const newSimilarJobs = similarJobs.map(similarjob => ({
          companyLogoUrl: similarjob.company_logo_url,
          employmentType: similarjob.employment_type,
          id: similarjob.id,
          jobDescription: similarjob.job_description,
          location: similarjob.location,
          rating: similarjob.rating,
          title: similarjob.title,
        }))

        this.setState({
          jobDetailsItem: newJobDetails,
          similarJobs: newSimilarJobs,
        })
      } else {
        this.setState({apiStatus: status.failed})
      }
    }

    /* */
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
          onClick={this.getJobItemDetails}
        >
          Retry
        </button>
      </div>
    </div>
  )

  renderSuccessView = () => {
    console.log('Success')
    const {jobDetailsItem, similarJobs} = this.state

    const {
      companyLogoUrl,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      title,
      companyWebsiteUrl,
      skills,
      lifeAtCompany,
    } = jobDetailsItem

    console.log(companyLogoUrl)

    return (
      <div
        style={{display: 'flex', alignItems: 'center', flexDirection: 'column'}}
      >
        <div className="jobItem" style={{width: '90%'}}>
          <div className="jobLogoNameCont">
            <img
              src={companyLogoUrl}
              alt="job details company logo"
              className="jobCompanyLogo"
            />
            <div>
              <h1 className="jobTitle">{title}</h1>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <FaStar className="starIcon" />
                <p
                  style={{
                    fontFamily: 'Roboto',
                    color: '#f1f5f9',
                    fontSize: '14px',
                  }}
                >
                  {rating}
                </p>
              </div>
            </div>
          </div>
          <div className="locationPackageCont">
            <div style={{display: 'flex'}}>
              <div className="LocationCont">
                <IoLocationSharp
                  style={{
                    fontSize: '14px',
                    color: '#f8fafc',
                    marginRight: '10px',
                  }}
                />
                <p
                  style={{
                    fontFamily: 'Roboto',
                    color: '#f8fafc',
                    fontSize: '14px',
                    fontWeight: '300',
                  }}
                >
                  {location}
                </p>
              </div>
              <div className="LocationCont">
                <BsBriefcaseFill
                  style={{
                    fontSize: '14px',
                    color: '#f8fafc',
                    marginRight: '10px',
                  }}
                />
                <p
                  style={{
                    fontFamily: 'Roboto',
                    color: '#f8fafc',
                    fontSize: '14px',
                    fontWeight: '300',
                  }}
                >
                  {employmentType}
                </p>
              </div>
            </div>
            <p
              style={{
                fontFamily: 'Roboto',
                color: '#f1f5f9',
                fontSize: '14px',
                fontWeight: '500',
              }}
            >
              {packagePerAnnum}
            </p>
          </div>
          <hr className="horizontalLine" style={{marginBottom: '15px'}} />
          <div className="linkCont">
            <h1
              className="jobDescHeading"
              style={{fontWeight: '500', fontSize: '20px'}}
            >
              Description
            </h1>
            <a
              href={companyWebsiteUrl}
              rel="noreferrer"
              target="_blank"
              style={{
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                color: '#6366f1',
                fontWeight: '500',
              }}
            >
              <span style={{marginRight: '6px', fontSize: '15px'}}>Visit</span>
              <FaExternalLinkAlt style={{fontSize: '15px'}} />
            </a>
          </div>
          <p className="jobDesc" style={{lineHeight: '1.8', fontSize: '16px'}}>
            {jobDescription}
          </p>
          <h1
            className="jobDescHeading"
            style={{fontWeight: '500', fontSize: '20px'}}
          >
            Skills
          </h1>
          {skills && (
            <ul className="skillsList">
              {skills.map(skill => (
                <li className="skillListItem" key={skill.name}>
                  <img
                    src={skill.image_url}
                    style={{width: '14%'}}
                    alt={skill.name}
                  />
                  <h1 className="skillName">{skill.name}</h1>
                </li>
              ))}
            </ul>
          )}
          <h1 className="lifeAtCompanyHead">Life At Company</h1>

          {lifeAtCompany && (
            <div className="lifeAtCompanyDescCont">
              <p className="lifeAtCompanyDesc">{lifeAtCompany.description}</p>
              <img
                src={lifeAtCompany.image_url}
                className="lifeAtCompanyImg"
                alt="life at company"
              />
            </div>
          )}
        </div>
        <div style={{width: '90%'}}>
          <h1 className="lifeAtCompanyHead" style={{alignSelf: 'flexStart'}}>
            Similar Jobs
          </h1>
          {similarJobs && (
            <ul className="similarJobsList">
              {similarJobs.map(similarJob => (
                <li className="similarJobItem" key={similarJob.id}>
                  <div className="jobLogoNameCont">
                    <img
                      src={similarJob.companyLogoUrl}
                      alt="similar job company logo"
                      className="jobCompanyLogo"
                      style={{width: '25%'}}
                    />
                    <div>
                      <h1 className="jobTitle" style={{fontSize: '25px'}}>
                        {similarJob.title}
                      </h1>
                      <div style={{display: 'flex', alignItems: 'center'}}>
                        <FaStar
                          className="starIcon"
                          style={{fontSize: '20px'}}
                        />
                        <p
                          style={{
                            fontFamily: 'Roboto',
                            color: '#f1f5f9',
                            fontSize: '20px',
                          }}
                        >
                          {similarJob.rating}
                        </p>
                      </div>
                    </div>
                  </div>
                  <h1 className="lifeAtCompanyHead" style={{fontSize: '25px'}}>
                    Description
                  </h1>
                  <p
                    className="lifeAtCompanyDesc"
                    style={{width: '100%', lineHeight: '2.3', fontSize: '17px'}}
                  >
                    {similarJob.jobDescription}
                  </p>
                  <div className="similarJobsLocCont">
                    <div className="LocationCont">
                      <IoLocationSharp
                        style={{
                          fontSize: '20px',
                          color: '#f8fafc',
                          marginRight: '10px',
                        }}
                      />
                      <p
                        style={{
                          fontFamily: 'Roboto',
                          color: '#f8fafc',
                          fontSize: '20px',
                          fontWeight: '300',
                        }}
                      >
                        {similarJob.location}
                      </p>
                    </div>
                    <div className="LocationCont">
                      <BsBriefcaseFill
                        style={{
                          fontSize: '20px',
                          color: '#f8fafc',
                          marginRight: '10px',
                        }}
                      />
                      <p
                        style={{
                          fontFamily: 'Roboto',
                          color: '#f8fafc',
                          fontSize: '20px',
                          fontWeight: '300',
                        }}
                      >
                        {similarJob.employmentType}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }

  renderView = () => {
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

  render() {
    return (
      <div className="detailsMainCont">
        <Header />
        <div className="detailsLowerCont">{this.renderView()}</div>
      </div>
    )
  }
}

export default JobItemDetails
