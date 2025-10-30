const Express = require('express');
const cors = require('cors');
const app = Express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(Express.json());

app.get('/', (req,res) => {
    res.send('users server is avaleble today')
});

const users = [
    {id : 1 , name: 'parvez', email: 'parvez@gmail.com' },
    {id : 2 , name: 'pavel', email: 'pavel@gmail.com' },
    {id : 3 , name: 'payel', email: 'payel@gmail.com' },
    {id : 4 , name: 'pajol', email: 'pajol@gmail.com' },
    {id : 5 , name: 'pawall', email: 'pawall@gmail.com' },
];
app.get('/users', (req, res)=> {
    res.send(users)
})
 
app.post('/users', (req, res) => {
   console.log('post method called', req.body);
   const newUser = req.body;
   newUser.id = users.length + 1;
   users.push(newUser);
   res.send(newUser);
   
})

app.listen(port, ()=>{
    console.log(`users server is stated port: ${port}`);
    
})