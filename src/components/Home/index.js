import Header from '../Header'
import {Link} from 'react-router-dom'

const Home = () => (
  <>
    <Header />
    <h1>Find The Job That Fits Your Life</h1>
    <p>Millions of people are searching for jobs</p>

    <Link to="/jobs">
      <button>Find Jobs</button>
    </Link>
  </>
)

export default Home