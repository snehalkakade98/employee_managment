
function Header(){
    // jsx 
    const myname = "snehal";
    
    return (
        <div>
          
           <h1>I am {myname?myname:"user not found"} || {10+20+30}</h1>
        </div>
    )
}

export function Header1(){
    
    const CallFunction = (a,b)=>{
        let res =  a+b;
        alert("called function : " +res);

    }

    const Apple = (a,b)=>{
        return "Apple";
    }
    const Sum = (a,b)=>{
        return a+b;
    }
    return (
        <div>
          
{/* jsx */}
           <button onClick={()=>{alert("hello")}}>Click me check jsx</button>
           <button onClick={()=>{CallFunction(10,20)}}>Call function jsx</button>
 <h2>{Apple()} {Sum(20,20)}</h2>
 

        </div>
    )
}

export default Header;
