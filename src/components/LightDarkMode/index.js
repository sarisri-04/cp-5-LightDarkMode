// Write your code here
import {Component} from 'react'

import './index.css'

class LightDarkMode extends Component {
  state = {isLightMode: false}

  onClickMode = () => {
    this.setState(prevState => ({
      isLightMode: !prevState.isLightMode,
    }))
  }

  render() {
    const {isLightMode} = this.state
    const modeClassName = isLightMode ? 'light-mode' : 'dark-mode'
    const headingClassName = isLightMode
      ? 'heading_lightMode'
      : 'heading_DarkMode'
    const buttonText = isLightMode ? 'Dark Mode' : 'Light Mode'

    return (
      <div className="container">
        <div className={`card ${modeClassName}`}>
          <h1 className={headingClassName}>Click To Change Mode</h1>
          <button type="button" onClick={this.onClickMode} className="button">
            {buttonText}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDarkMode
