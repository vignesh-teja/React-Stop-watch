// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  tID = null

  state = {
    displayTime: '00:00',
    minutes: 0,
    seconds: 0,
    isStartClicked: false,
    isStopClicked: false,
    isResetClicked: false,
  }

  componentWillUnmount() {
    clearInterval(this.tID)
  }

  updateDisplay = () => {
    const {minutes, seconds} = this.state
    const min = minutes < 10 ? `0${minutes}` : minutes
    const sec = seconds < 10 ? `0${seconds}` : seconds
    this.setState({displayTime: `${min}:${sec}`})
  }

  renderTime = () => {
    const {seconds} = this.state

    if (seconds === 59) {
      this.setState(
        prevState => ({
          minutes: prevState.minutes + 1,
          seconds: 0,
        }),
        this.updateDisplay,
      )
    } else {
      this.setState(
        prevState => ({
          seconds: prevState.seconds + 1,
        }),
        this.updateDisplay,
      )
    }
  }

  onStartBtnClick = () => {
    clearInterval(this.tID)
    this.tID = setInterval(this.renderTime, 1000)
    this.setState(
      prevState => ({
        isStartClicked: !prevState.isStartClicked,
      }),
      this.updateDisplay,
    )
  }

  onStopBtnClick = () => {
    clearInterval(this.tID)
    this.setState(
      prevState => ({
        isStopClicked: !prevState.isStopClicked,
      }),
      this.updateDisplay,
    )
  }

  onResetBtnClick = () => {
    clearInterval(this.tID)
    this.setState(prevState => ({
      isResetClicked: !prevState.isResetClicked,
      displayTime: '00:00',
      minutes: 0,
      seconds: 0,
    }))
  }

  render() {
    const {displayTime} = this.state
    return (
      <div className="bg-container">
        <h1 className="title">Stopwatch</h1>
        <div className="app-container">
          <div className="img-p-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
              alt="stopwatch"
              className="sub-image"
            />
            <p className="desc">Timer</p>
          </div>
          <h1 className="time">{displayTime}</h1>
          <div className="btns-container">
            <button
              className="start-btn"
              onClick={this.onStartBtnClick}
              type="button"
            >
              Start
            </button>
            <button
              className="stop-btn"
              onClick={this.onStopBtnClick}
              type="button"
            >
              Stop
            </button>
            <button
              className="reset-btn"
              onClick={this.onResetBtnClick}
              type="button"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
