import React from "react";

class AboutClass extends React.Component {
  constructor(props) {
    super(props);
    console.log(props);
    //state variable constructor
    this.state = {
      count: 0, //state variable 1
      count2: 1, //state variable 2
    };
  }
  render() {
    const { count, count2 } = this.state;
    return (
      <div className="bg-gray-200 p-4 mb-4 rounded-md max-w-sm flex items-center shadow-sm hover:shadow-md transition-shadow">
        <h1>count1:{count}</h1>
        <h1>count1:{count2}</h1>
        //update the state variable
        <button onClick={()=>{
            this.setState({
                count:this.state.count+1
            })
        }}>inc</button>
        <div className="mr-4">
          <h1 className="text-lg font-semibold">Name:{this.props.name}</h1>
          <h3>Location: Patna</h3>
          <h3>
            Twitter: <span className="text-blue-600">@sahnawaz_7</span>
          </h3>
        </div>
        <img
          className="h-16 w-16 rounded-full object-cover"
          src="https://avatars.githubusercontent.com/u/144252639?v=4"
          alt="Sahnawaz"
        />
      </div>
    );
  }
}

export default AboutClass;
