import { Component } from 'react'

// If a 3D scene fails (no GPU, driver bug, WebGL context lost, chunk failed to load),
// render nothing instead of taking the whole page down. The CSS backgrounds remain.
export default class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('3D scene disabled:', error?.message ?? error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}
