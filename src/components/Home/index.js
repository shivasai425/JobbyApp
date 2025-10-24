import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

class Home extends Component {
  handleFindJobs = () => {
    const {history} = this.props
    history.push('/jobs')
  }

  render() {
    return (
      <div className="homeMainCont">
        <Header />
        <div className="homePageCont">
          <div className="homeContentCont" style={{height: '50vh'}}>
            <h1 className="homePageMainHead">
              Find The Job That Fits Your Life
            </h1>
            <p className="homePageDesc">
              Millions of people are searching for jobs, salary information,
              company reviews. Find the job that fits your ability and
              potential.
            </p>
            <Link to="/jobs">
              <button type="button" className="jobsBtn">
                Find Jobs
              </button>
            </Link>
          </div>
        </div>
      </div>
    )
  }
}

export default Home
