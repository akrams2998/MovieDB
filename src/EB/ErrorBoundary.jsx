import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // You can also log the error to an error reporting service
    console.log(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeTC2xwEp69UsNfB92F_NSM7hROCNYzWK4fFIPoYxUzA&s=10" />

    }

    return this.props.children; 
  }
}

export default ErrorBoundary;