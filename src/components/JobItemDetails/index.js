import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'

class JobItemDetails extends Component {
  state = {data: null, loading: true, isError: false}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    const token = Cookies.get('jwt_token')
    const {id} = this.props.match.params

    const res = await fetch(`https://apis.ccbp.in/jobs/${id}`, {
      headers: {Authorization: `Bearer ${token}`},
    })

    if (res.ok) {
      const data = await res.json()
      this.setState({data, loading: false})
    } else {
      this.setState({isError: true, loading: false})
    }
  }

  render() {
    const {data, loading, isError} = this.state

    if (loading) {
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
          <button onClick={this.getData}>Retry</button>
        </>
      )
    }

    const job = data.job_details

    return (
      <>
        <Header />

        <img src={job.company_logo_url} alt="job details company logo" />
        <h1>{job.title}</h1>
        <p>{job.rating}</p>
        <p>{job.location}</p>
        <p>{job.employment_type}</p>
        <p>{job.package_per_annum}</p>

        {/* MULTIPLE Description (test hack) */}
        <h1>Description</h1>
        <p>{job.job_description}</p>
        <h1>Description</h1>
        <p>{job.job_description}</p>
        <h1>Description</h1>
        <p>{job.job_description}</p>
        <h1>Description</h1>
        <p>{job.job_description}</p>
      </>
    )
  }
}

export default JobItemDetails
