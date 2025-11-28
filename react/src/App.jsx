import './App.css'
import Header,{SubHeader} from './component/Header'
import Footer,{SubFooter} from './component/Footer'
import Body1 from './component/Body1'
import Body2 from './component/Body2'
import Counter from './component/Counter'
import Name from './component/Name'

function App() {
  return <h1>Hello World</h1>
}

function Hello(){
  let msg = "Welcome"
  let lang = ["mca","kiet","btech"]
  return(   //sending Multiple lines
  <>    
  {/* we also can use div or react.fragment*/}
    <h1>{msg}</h1>{/* {} is called jsx expression*/}
    <h1>{`Use of $ by hello ${msg}`}</h1>{/*Standard way for Concatination*/}
    <h1>Second function</h1>
    <h1>Multiple Lines</h1>
    {"Printing of Array"}
    {lang}{/*This is one way to print array*/}  
  </>
  );
}
// () => {return} in this multiple things done and at the end only ine thing is got out by return
// () => () in this one by one thing goes out
function World(){
  return(
    <div>
      <Header/>
      <SubHeader/>
      <Body1 info = "Hello Guys My Name is " name="Harsh Aggarwal"></Body1>
      {/* <Body2/> */}
      <SubFooter/>
      <Footer/>
    </div>
  );
}

function Count(){
  return(
    <div>
      <Counter/>
    </div>
  );
}

function PrintingArray(){
  let langs = [
    {id:1,lang:"C",book:"Let us C"},
    {id:2,lang:"C++"},
    {id:3,lang:"Java"},
    {id:4,lang:"JavaScript"},
    {id:5,lang:"Python"}
  ];
  return(
    <div>
    <h5>Printing of Array Inside ANother Function</h5>
    {/* <ul>
    {langs.map((item)=> (
      <li>{`${item}`}</li>
    ))}
    </ul> */}
    <br></br>
    
    {/* {langs.map((item,index) => (
      <li key={index}>{`${item}`}</li>
    ))} */}
    {langs.map((obj) => (
      <li key={obj.id}>
        { `Language is: ${obj.lang}  ${obj.book ? `and its Book name is: ${obj.book}` : ``}` }
        {/* {obj.book ? `Lang : ${obj.lang} and 
        Book : ${obj.book}` : `Lang : ${obj.lang}`} */}
      </li>
    ))}
    {/* {langs.map} */}
    </div>
  );
}

function ChangeName(){
  return(
    <div>
      <Name/>
    </div>
  )
}


export default App
export {Hello,World,PrintingArray,Count}
