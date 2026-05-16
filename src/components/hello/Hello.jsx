import './hello.css';

function Hello(){
    const firstName = "Will"
    function help(){
        return "How are you?"
    }
    return ( <div className="hello">
         <h1>Hello , {firstName} !</h1>
         {help()}
         </div> );
}

export default Hello;