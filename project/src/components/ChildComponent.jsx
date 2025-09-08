// 2->if u r sending a function ,then react.memo wont be able to save you from re-rendering
import React from "react";

export const ChildComponent = React.memo((props) => {
  console.log("Always re-render");
  return (
    <div>
      <button onClick={props.handleClick}>
        {props.changeBtn}
        </button>
    </div>
  );
});






// 1->React.memo-> wrap-> component -> component -> re-render tabhi hoga jab props change honge nahi toh re-render nahi hoga

// import React from "react";
// 
// export const ChildComponent = React.memo((props) => {
//   console.log("Always re-render");
//   return (
    // <div>
      {/* <button>{props.changeBtn}</button> */}
    {/* </div> */}
//   );
// });



