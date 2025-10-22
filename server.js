const express=require('express')
const mongoose=require('mongoose')
const path=require('path')
const bodyParser=require('body-parser')

const app=express()

mongoose.connect('mongodb://localhost:27017/formData',{
    useNewUrlParse:true,
    useUnifiedTopology: true,
}).then(()=> console.log("mongodb connected"))
  .catch(err=> console.log("Error connecting to mongodb"))  

const FormSchema=new mongoose.Schema({
    patient:String,
    doctor:String,
});

const FormData=mongoose.model('FormData',FormSchema);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/insert', async (req, res) => {
  try {
    const { patient, doctor } = req.body;
    const data = new FormData({ patient, doctor });
    await data.save();
    res.redirect('/insert.html');
  } catch (err) {
    res.status(500).send('Error inserting data');
  }
});

app.get('/api/data', async (req, res) => {
  try {
    const data = await FormData.find();
    res.json(data);
  } catch (err) {
    res.status(500).send('Error fetching data');
  }
});

app.post('/delete', async (req, res) => {
  try {
    const { id } = req.body;
    await FormData.findByIdAndDelete(id);
    res.redirect('/delete.html');
  } catch (err) {
    res.status(500).send('Error deleting data');
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});