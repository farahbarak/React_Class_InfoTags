import React from "react";
import InfoTag from "./components/InfoTags";
function App(){
  return(
  <div className="Card">
            <h2>React Class Assignments'InfoTags</h2>

        <><div className="week1">
      <InfoTag label="Course" value="BasicReact" />
      <InfoTag label="Week " value="1" />
      <InfoTag label="Topic" value="Props , Component" />
      <InfoTag label="Instructor" value="Mr Ehsan Ehrari" />

    </div>
    <div className="week2">
        <InfoTag label="Course" value="BasicReact" />
        <InfoTag label="Week " value="2" />
        <InfoTag label="Topic" value=" State , List and Keys" />
        <InfoTag label="Instructor" value="Mr Ehsan Ehrari" />

      </div></>
          <div className="week3">
        <InfoTag label="Course" value="BasicReact" />
        <InfoTag label="Week " value="3" />
        <InfoTag label="Topic" value=" UseEffect , SideEffect" />
        <InfoTag label="Instructor" value="Mr Ehsan Ehrari" />

      </div>
  </div>

  );
}
export default App