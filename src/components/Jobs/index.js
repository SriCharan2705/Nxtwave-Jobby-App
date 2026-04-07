import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import {Link} from 'react-router-dom'

class Jobs extends Component {
  state = {
    jobs: [],
    profile: null,
    search: '',
    isLoading: true,
    isError: false,
  }

  componentDidMount() {
    this.getAll()
  }

  getAll = async () => {
    await this.getProfile()
    await this.getJobs()
  }

  getProfile = async () => {
    const token = Cookies.get('jwt_token')

    const res = await fetch('https://apis.ccbp.in/profile', {
      headers: {Authorization: `Bearer ${token}`},
    })

    if (res.ok) {
      const data = await res.json()
      this.setState({profile: data.profile_details})
    }
  }

  getJobs = async () => {
    const {search} = this.state
    const token = Cookies.get('jwt_token')

    const res = await fetch(
      `https://apis.ccbp.in/jobs?employment_type=&minimum_package=&search=${search}`,
      {headers: {Authorization: `Bearer ${token}`}}
    )

    if (res.ok) {
      const data = await res.json()
      this.setState({jobs: data.jobs, isLoading: false})
    } else {
      this.setState({isError: true, isLoading: false})
    }
  }

  render() {
    const {jobs, profile, isLoading, isError, search} = this.state
    const {employmentTypesList, salaryRangesList} = this.props

    if (isLoading) {
      return (
        <div data-testid="loader">
          <Loader type="ThreeDots" color="#fff" />
        </div>
      )
    }

    if (isError) {
      return (
        <>
          <img
            src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
            alt="failure view"
          />
          <h1>Oops! Something Went Wrong</h1>
          <p>We cannot seem to find the page you are looking for</p>
          <button onClick={this.getJobs}>Retry</button>
        </>
      )
    }

    return (
      <>
        <Header />

        {/* SEARCH */}
        <input
          type="search"
          value={search}
          onChange={e => this.setState({search: e.target.value})}
        />
        <button data-testid="searchButton" onClick={this.getJobs}>
          Search
        </button>

        {/* FILTERS */}
        <h1>Type of Employment</h1>
        {employmentTypesList.map(item => (
          <div key={item.employmentTypeId}>
            <input type="checkbox" id={item.employmentTypeId} />
            <label htmlFor={item.employmentTypeId}>{item.label}</label>
          </div>
        ))}

        <h1>Salary Range</h1>
        {salaryRangesList.map(item => (
          <div key={item.salaryRangeId}>
            <input type="radio" name="salary" id={item.salaryRangeId} />
            <label htmlFor={item.salaryRangeId}>{item.label}</label>
          </div>
        ))}

        {/* PROFILE */}
        {profile && (
          <div>
            <img src={profile.profile_image_url} alt="profile" />
            <h1>{profile.name}</h1>
            <p>{profile.short_bio}</p>
          </div>
        )}

        {/* JOBS */}
        {jobs.length === 0 ? (
          <>
            <img
              src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
              alt="no jobs"
            />
            <h1>No Jobs Found</h1>
            <p>We could not find any jobs. Try other filters.</p>
          </>
        ) : (
          <ul>
            {jobs.map(job => (
              <Link key={job.id} to={`/jobs/${job.id}`}>
                <li>
                  <img src={job.company_logo_url} alt="company logo" />
                  <h1>{job.title}</h1>
                  <p>{job.rating}</p>
                  <p>{job.location}</p>
                  <p>{job.employment_type}</p>

                  <h1>Description</h1>
                  <p>{job.job_description}</p>
                </li>
              </Link>
            ))}
          </ul>
        )}
      </>
    )
  }
}

export default Jobs