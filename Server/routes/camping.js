const express = require('express');
const router = express.Router();

// Method - GET,POST,PUT,PATCH,DELETE ✅

//@ENDPOINT http://localhost:4000/api/camping
//@METHOD   GET (list camping, ค้นหาสินค้า)
//@ACCESS   Public
router.get('/camping', (req, res) => { //req รับค่า id, res ส่งค่ากลับ
    // code body
    res.send('Camping GET Request');
});

//@ENDPOINT http://localhost:4000/api/camping/1
//@METHOD   GET (read camping เข้าไปหาสินค้าใน)
//@ACCESS   Public
router.get('/camping/:id', (req, res) => { 
    // code body
    console.log(req.params.id); 
    res.send('Camping GET Request');
});

//@ENDPOINT http://localhost:4000/api/camping
//@METHOD   POST ( create Camping)
//@ACCESS   Private
router.post('/camping',(req, res) => { //req รับค่า id, res ส่งค่ากลับ
    // code body
    const { title, price } = req.body;
    console.log(price);              //ต้องใช้ express.json() ด้วย
    console.log(title);
    res.send('Camping POST Request');
});

//@ENDPOINT http://localhost:4000/api/camping/1
//@METHOD   PUT (edit Camping)
//@ACCESS   Private
router.put('/camping/:id', (req, res) => { //req รับค่า id, res ส่งค่ากลับ
    // code body
    console.log(req.params.id); 
    res.send('Camping PUT Request');
});

//@ENDPOINT http://localhost:4000/api/camping/1
//@METHOD   Delete (delete Camping)
//@ACCESS   Private
router.delete('/camping/:id', (req, res) => { //req รับค่า id, res ส่งค่ากลับ
    // code body
    res.send('Camping DELETE Request');
});

module.exports = router;