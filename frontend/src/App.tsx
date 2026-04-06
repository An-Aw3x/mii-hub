import {useEffect, useState} from 'react';


function App() {
  useEffect(() => {
    const getData = async () => {
      const response = await fetch('/api/miis');
      const data = await response.json();
      console.log(data);
    }
    getData();
  }, []);

  return null;
}

export default App;