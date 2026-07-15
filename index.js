const express = require('express');
const app = express();
const port = 4502;
const worldCup = [
  {
    country: 'Argentina',
    year: 2022,
    winner: 'Argentina'
  },
  { 
    country: 'France',
    year: 2018,
    winner: 'France'  
  },
   {
     country: 'Brazil',
     year: 1994,
     winner: 'Brazil'
   },
   {
     country: 'Germany',
     year: 2014,
     winner: 'Germany'
   },
   {
      country: 'Spain',   
      year: 2010,
      winner: 'Spain'
   },
   {
      country: 'Italy',
      year: 2006,
      winner: 'Italy'
   }
]

app.get('/', (req, res) => {
    res.send('Welcome to backend class');
    console.log('Access');
    
});

app.get('/worldcup', (req, res) => {
    res.send(worldCup);
    
});     

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});