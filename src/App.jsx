import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import Todo from './components/Todo';

const App = () => {
  return (
    <div className='bg-sky-700 grid py-4 min-h-screen' >
      
      <Todo/>
      
    </div>
  )
}

export default App