import { useState } from "react";
import Num from "./Num"
import Button from "./Button"

function App() {
  const [ num, setNum ] = useState(0);
  return (
    <div style={{textAlign: 'center'}}>
      <Num num={num} />
      <Button num={num} setNum={setNum} />
    </div>
  )
}

export default App;
