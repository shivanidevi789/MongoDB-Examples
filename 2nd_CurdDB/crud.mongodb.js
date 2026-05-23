 // Select the database to use

 //  https://www.mongodb.com/resources/products/fundamentals/create-database

 use('curdDb');

 db.createCollection("Courses")

 //  Create operator


 //  db.Courses.insertOne({
 //      "name": "HTML",
 //      "price": 100,
 //      "assignment": 12
 //  })
 //  db.Courses.insertMany(
 //      [{
 //              "name": "CSS",
 //              "price": 120,
 //              "assignment": 10
 //          },
 //          {
 //              "name": "JavaScript",
 //              "price": 200,
 //              "assignment": 15
 //          },
 //          {
 //              "name": "Python",
 //              "price": 250,
 //              "assignment": 18
 //          },
 //          {
 //              "name": "Java",
 //              "price": 220,
 //              "assignment": 14
 //          },
 //          {
 //              "name": "C",
 //              "price": 150,
 //              "assignment": 9
 //          },
 //          {
 //              "name": "C++",
 //              "price": 180,
 //              "assignment": 11
 //          },
 //          {
 //              "name": "PHP",
 //              "price": 160,
 //              "assignment": 13
 //          },
 //          {
 //              "name": "SQL",
 //              "price": 140,
 //              "assignment": 8
 //          },
 //          {
 //              "name": "React",
 //              "price": 300,
 //              "assignment": 20
 //          }
 //      ]

 //  )



 // Read Operator

 //  let a = db.Courses.find({ price: 100 })
 //  console.log(a.toArray())

 //  let b = db.Courses.findOne({ price: 100 })


 // Update Operation 

 //  db.Courses.updateOne({ price: 200 }, { $set: { price: 90 } })

 //  db.Courses.updateMany({ price: 500 }, { $set: { price: 450 } })
 //  db.Courses.updateMany({}, { $set: { price: 200 } })


 //  Delete Operation

 // db.Courses.deleteOne({ price: 200 })
 db.Courses.deleteMany({ price: 200 })