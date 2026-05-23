 use('main');

 // Insert a few documents into the mydatabse collection.
 db.getCollection('mydatabase').insertMany([{
         "name": "python",
         "price": 200000,
         "instructor": "Shivani"
     },
     {
         "name": "java",
         "price": 180000,
         "instructor": "Rahul"
     },
     {
         "name": "javascript",
         "price": 150000,
         "instructor": "Neha"
     },
     {
         "name": "data science",
         "price": 250000,
         "instructor": "Amit"
     },
     {
         "name": "machine learning",
         "price": 270000,
         "instructor": "Priya"
     },
     {
         "name": "web development",
         "price": 160000,
         "instructor": "Vikas"
     },
     {
         "name": "c++",
         "price": 140000,
         "instructor": "Kiran"
     },
     {
         "name": "android development",
         "price": 220000,
         "instructor": "Sonal"
     },
     {
         "name": "ui/ux design",
         "price": 175000,
         "instructor": "Rohit"
     },
     {
         "name": "cloud computing",
         "price": 300000,
         "instructor": "Meena"
     }
 ]);



 // Print a message to the output window.
 console.log("Done Inserting Documents");