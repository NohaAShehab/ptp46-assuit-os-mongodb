
/***
 * 
 * 
 * first time you connect to mongodb server , you connected by default
 * to database ---> test, empty database it will be created until 
 * you add data to 
 * 
 */

// show available dbs;

show dbs; 



/***
 * how the database work ?
 *  mongodb --> use engine wiredTiger --> high performance database engine store and manage data 
 *  provide interactive env. you can write js in --> everything in js except dom operation 
 * 
 * how the data --stored:
 * data is stored in format like json --> bson  (binary json)
 * 
 * 
 * in json you can save object, array , string, float, int, boolean
 * 
 * in bson ==> additional datatypes --> we can use to represent data 
 * -> date datatype, object_id --> generated id --> unique, BinData
 * 
 * 
 * mongodb --> database is not created until it contains data 
 * 
 *
 * 
 */

// create my first document 
db.students.insertOne({
    "name": "ahmed", 
    "track": "OS"
})

// create first database
use iti; 

// to all documents in certain collection 

db.students.find()

/***
 * 
 * when you create new document in mongodb 
 * --> each document has primary key saved in field --> _id 
 * if you don't provide it --> mongo will automatically generated form type
 * object _id 
 */






/***
 * 
 * inserOne --> 
 * 
 * db.collectionName.insertOne(
 * {
 *  
 * })
 * 
 */
db.collectionName.insertMany(
[{}, {}, {}]
)


/// lecture demo 

let instructorsArray = [{
    _id: 6, firstName: "noha", lastName: "hesham",
    age: 21, salary: 3500,
    address: { city: "cairo", street: 10, building: 8 },
    courses: ["js", "mvc", "signalR", "expressjs"]
},

{
    _id: 7, firstName: "mona", lastName: "ahmed",
    age: 21, salary: 3600,
    address: { city: "cairo", street: 20, building: 8 },
    courses: ["es6", "mvc", "signalR", "expressjs"]
},

{
    _id: 8, firstName: "mazen", lastName: "mohammed",
    age: 21, salary: 7040,
    address: { city: "Ismailia", street: 10, building: 8 },
    courses: ["asp.net", "mvc", "EF"]
},

{
    _id: 9, firstName: "ebtesam", lastName: "hesham",
    age: 21, salary: 7500,
    address: { city: "mansoura", street: 14, building: 3 },
    courses: ["js", "html5", "signalR", "expressjs", "bootstrap"]
}

    , {
    "_id": 10,
    "firstName": "badr",
    "lastName": "ahmed",
    "age": 22.0,
    "salary": 5550.0,
    "address": {
        "city": "cairo",
        "street": 10.0,
        "building": 8.0
    },
    "courses": [
        "sqlserver",
        "mvc",
        "signalR",
        "asp.net"
    ]
},
{
    "_id": 2,
    "firstName": "mona",
    "lastName": "mohammed",
    "age": 21.0,
    "salary": 3600.0,
    "address": {
        "city": "mansoura",
        "street": 20.0,
        "building": 18.0
    },
    "courses": [
        "es6",
        "js",
        "mongodb",
        "expressjs"
    ]
},
{
    "_id": 3,
    "firstName": "mazen",
    "lastName": "ali",
    "age": 30.0,
    "salary": 7010.0,
    "address": {
        "city": "cairo",
        "street": 10.0,
        "building": 5.0
    },
    "courses": [
        "asp.net",
        "mvc",
        "EF"
    ]
},
{
    "_id": 4,
    "firstName": "ebtesam",
    "lastName": "ahmed",
    "age": 28.0,
    "salary": 6200.0,
    "address": {
        "city": "mansoura",
        "street": 14.0,
        "building": 7.0
    },
    "courses": [
        "js",
        "html5",
        "signalR",
        "expressjs",
        "bootstrap",
        "es6"
    ]
}];

db.instructor.insertMany(instructorsArray)

db.instructors.insertMany(instructorsArray)

db.instructor.drop()


//


// select * from students; 
db.instructors.find()


// select * from students  limit 1; --> get first objects.
db.instructors.findOne()

//


db.instructors.find()  // result set --> contains all fields in the documents


db.instructors.insertOne({
    "username":"Ahmed",
    "track": "OS"
})



/**
 * 
 * hints
 * dataa = db.instructors.find()
// dataa is cursor 
// toArray() # convert to array --> 
print(dataa.length)
for (let i=0; i<5 ; i++){
    
    print("document",i)
    }
    
// resultset.forEach
 * 
 * 
 */

// 

db.instctors.find() // get all objects

select firstName, lastName from istructors ;

// how it could be applied in mongo


db.instructors.find(
{}, // contain condition you want to apply 
{} // projection --> fields you need to select ???
)



// get firstName and lastName


db.instructors.find(
{}, // contain condition you want to apply 
{

    firstName:1, 
    lastName:1 
} // projection --> fields you need to select ???
) 
/**
 * 
 * select _id, firstName, lastName from instructors;
 * by default each document must dispalyed with its _id : primary key 
 * 
 */

// if you need the _id to be hidden you must say it explicitly 
db.instructors.find(
{}, // contain condition you want to apply 
{

    "firstName":1, 
    "lastName":1 , 
    "_id": 0
} // projection --> fields you need to select ???
) 

////
db.instructors.find(
{

    "firstName":1, 
    "lastName":1 , 
    "_id": 0
} // projection --> fields you need to select ???
) 

/// select firstName , lastName from instructors where _id =6;

db.instructors.find(
    {
        _id: 6
    }, // condition
    {

        "firstName":1, 
        "lastName":1 , 
        "_id": 0
    } // projection --> fields you need to select ???
) 

/**
 * 
 * 
 * in projection --> specify which fields should be selected ?
 * 
 * firstName: 1 ,  -->1 true --> get field
 * _id:  0 ==> 0 --> false -->exclude this field
 */


// word file --> question + answer + screenshot of answer