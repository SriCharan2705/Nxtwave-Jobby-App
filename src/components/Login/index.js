import {Component} from 'react'
import Cookies from 'js-cookie'

class Login extends Component {
  state = {username: '', password: '', error: ''}

  onSubmit = async e => {
    e.preventDefault()
    const {username, password} = this.state

    const res = await fetch('https://apis.ccbp.in/login', {
      method: 'POST',
      body: JSON.stringify({username, password}),
    })
    const data = await res.json()

    if (res.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 1})
      this.props.history.replace('/')
    } else {
      this.setState({error: data.error_msg})
    }
  }

  render() {
    const {username, password, error} = this.state

    return (
      <form onSubmit={this.onSubmit}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
        />

        <label htmlFor="username">USERNAME</label>
        <input
          id="username"
          value={username}
          onChange={e => this.setState({username: e.target.value})}
        />

        <label htmlFor="password">PASSWORD</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => this.setState({password: e.target.value})}
        />

        <button type="submit">Login</button>
        {error && <p>{error}</p>}
      </form>
    )
  }
}

export default Login