import React, { useCallback } from 'react'
import { useState } from 'react'
import { ChildComponent } from './ChildComponent';

function Counter() {
    const [count,setCount] = useState(0);

    // function handleClick(){
        // setCount(count+1);
    // }


    // freez
//       const handleClick = useCallback(()=>{
//           setCount(count+1);
//   },[])

    const handleClick = useCallback(()=>{
            setCount(count+1);
    },[count])

  return (
    <div>
       <p>Counter:</p> {count}
        <br /><br />
        <button onClick={handleClick}>
            Increment
        </button>
        <br /><br />
        <ChildComponent changeBtn="clickmee3"  handleClick={handleClick} />
    </div>
  )
}

export default Counter
