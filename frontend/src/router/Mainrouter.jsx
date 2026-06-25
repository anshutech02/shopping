import {Routes,Route} from 'react-router-dom';
import Login from '../login';
import Banner from '../Banner';
import react from 'react';
import Register from '../Register';

const Mainrouter = () => {
    return(
        <Routes>
            <Route path='/' element={<Login/>} />
            <Route path='/banner' element={<Banner/>} />
            <Route path='/register' element={<Register/>}/>
        </Routes>
    );
};

 export default Mainrouter;