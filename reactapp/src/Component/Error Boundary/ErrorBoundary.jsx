import React from "react"

class ErrorBooundary extends React.Component{
    constructor(props){
     super(props)

     this.state={
        hashError:false,
     }
    }

    static getDerivedStateFromError(error) {
        return {
            hasError:true,
        }
    }

    componentDidCatch(error,info){
        console.log(error,info);
    }

    render(error){
        if (this.state.hasError) {
            return(
            <h2>Something went wrong.</h2>
            )

        }

        return this.props.children
    }
}

export default ErrorBooundary