import { Component } from "react";
class DefaultProps extends Component{
    constructor(props){
        super(props);
    }
    static defaultProps={email:"teja@gmail.com",gender:"M"}
    render(){
        console.log(this.props)
    }
}
export default DefaultProps