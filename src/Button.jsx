
const Button = ({ num, setNum }) => {
  return (
    <div>
      <button onClick={() => setNum(Math.min(num + 1, 15))}>+1</button>
      <button onClick={() => setNum(Math.min(num + 15, 15))}>+15</button>
      <button onClick={() => setNum(Math.max(num - 1, 0))}>-1</button>
      <button onClick={() => setNum(Math.max(num - 15, 0))}>-15</button>
      
      <button onClick={() => { setNum(num = 0) }}>reset</button>
    </div>
  );
}

export default Button;