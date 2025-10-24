import {Component} from 'react'
import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'
import {BsBriefcaseFill} from 'react-icons/bs'

class JobItem extends Component {
  state = {job: {}}

  componentDidMount() {
    const {item} = this.props
    const newItem = {
      companyLogoUrl: item.company_logo_url,
      employmentType: item.employment_type,
      id: item.id,
      jobDescription: item.job_description,
      location: item.location,
      packagePerAnnum: item.package_per_annum,
      rating: item.rating,
      title: item.title,
    }
    this.setState({job: newItem})
  }

  render() {
    const {job} = this.state
    const {
      companyLogoUrl,
      title,
      employmentType,
      jobDescription,
      location,
      packagePerAnnum,
      rating,
      id,
    } = job
    return (
      <Link to={`/jobs/${id}`} style={{textDecoration: 'None'}}>
        <li className="jobItem">
          <div className="jobLogoNameCont">
            <img
              src={companyLogoUrl}
              alt="company logo"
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
          <h1 className="jobDescHeading">Description</h1>
          <p className="jobDesc">{jobDescription}</p>
        </li>
      </Link>
    )
  }
}

export default JobItem
