import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Hello ,World,PrintingArray,Count} from './App.jsx'
import Name from './component/Name.jsx'
import UseEffectInfo from './component/UseEffectInfo.jsx'
import UseContext from './component/UseContext.jsx'
import Color from './component/Color.jsx'
import UseReducerSelf from './component/UseReducerSelf.jsx'
import UseReducerSelf1 from './component/UseReducerSelf1.jsx'
import UseMemoInfo from './component/UseMemoInfo.jsx'
import UseCallBackInfo from './component/UseCallBackInfo.jsx'
import UseCallBackTask from './component/UseCallBackTask.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <World/> */}
    {/* <Hello/> */}
    {/* <Count/> */}
    {/* <Name/> */}
    {/* <UseEffectInfo/> */}
    {/* <UseContext/> */}
    {/* <UseReducerSelf1/> */}
    {/* <UseMemoInfo/> */}
    {/* <UseCallBackInfo/> */}
    <UseCallBackTask/>
    {/* <Color/> */}
    {/* <PrintingArray/> */}
  </StrictMode>,
)
