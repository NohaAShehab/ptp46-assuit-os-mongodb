


// find operator 

//************* comparison operator */

// select * from instructors where salary > 5000 ; 

db.instructors.find(
    {
        salary: 5000 // exact match 
    },
    {firstName:1, salary:1})


db.instructors.find(
    {
        salary : {$gt: 5000}
    },
    {firstName:1, salary:1})



db.instructors.find(
    {
        salary : {$gte: 5000}
    },
    {firstName:1, salary:1})


// in operator

db.instructors.find(
    {
        age: {$in : [22, 28]}
    }, //  condition
    {
        firstName:1, 
        age:1
    }  // projection
)


// between 22, 30 

// age > 22 and age < 30 

//*********************Logical operators*********** */

db.instructors.find(
    {
       age: {$gt : 22},
       age: {$lt : 30}
    }, //  condition
    {
        firstName:1, 
        age:1
    }  // projection
)

// and, or, not top level operator

db.instructors.find(
    {
        $and : [
            {age: {$gt:22}},
            {age: {$lte: 30}}
        ]
     
    }, //  condition
    {
        firstName:1, 
        age:1
    }  // projection
)

///////////////
db.instructors.find(
    {
   
            age: {$lte: 30, $gt:22}
     
     
    }, //  condition
    {
        firstName:1, 
        age:1
    }  // projection
)


/***
 * 
 * 
 * and    --> &&
 * 
 */





//********************************* */

/*


*{
    "_id" : 7.0,
    "firstName" : "mona",
    "lastName" : "ahmed",
    "age" : 21.0,
    "salary" : 3600.0,
    "address" : {
        "city" : "cairo",
        "street" : 20.0,
        "building" : 8.0
    },  // represent relation 
    "courses" : [ 
        "es6", 
        "mvc", 
        "signalR", 
        "expressjs"
    ]
}/

/********* embedded object  city --> cairo  */

db.instructors.find(
    {{
    "_id" : 7.0,
    "firstName" : "mona",
    "lastName" : "ahmed",
    "age" : 21.0,
    "salary" : 3600.0,
    "address" : {
        "city" : "cairo",
        "street" : 20.0,
        "building" : 8.0
    },  // represent relation 
    "courses" : [ 
        "es6", 
        "mvc", 
        "signalR", 
        "expressjs"
    ]
}
       address:"cairo"
     
    }, //  condition
    {
        firstName:1, 
        address:1
    }  // projection
)


db.instructors.find(
    {
       address.city:"cairo"
     
    }, //  condition
    {
        firstName:1, 
        address:1
    }  // projection
)

// 

db.instructors.find(
    {
       'address.city':"cairo"
     
    }, //  condition
    {
        firstName:1, 
        address:1
    }  // projection
)
//
db.instructors.find(
    {
       'address.city':"cairo"
     
    }, //  condition
    {
        firstName:1, 
        'address.city':1
    }  // projection
)

/// Array operators ??
/// instructor --> teach js ??
db.instructors.find(
    {
      courses: "es6" // if courses is an array 00> and contains es6 I will return with document 
     
    }, //  condition
    {
        firstName:1, 
        courses:1
    }  // projection
)

// mongo {courses: 'es6'} or {courses: ['es6', 'dd']} --> return with these documents.


    db.instructors.find(
    {
      courses: ["es6", "JavaScript"] // search for object contains and array exact match ["es6", "JavaScript"]
     
    }, //  condition
    {
        firstName:1, 
        courses:1
    }  // projection
)

// need to return with any document has courses --> courses contains ["es6", "JavaScript"]

// array operator -->all 
   db.instructors.find(
    {
      courses: {
        $all:  ["es6", "JavaScript"]
      }
     
    }, //  condition
    {
        firstName:1, 
        courses:1
    }  // projection
)

// elemMatch

db.instructors.insertOne(
    {
    "_id" : 6,
    "firstName" : "Noha",
    "lastName" : "Shehab",
    "age" : 33.0,
    "salary" : 3600.0,
    "address" : {
        "city" : "cairo",
        "street" : 20.0,
        "building" : 8.0
    }, 
    "courses" : [ 
        "es6", 
        "mvc", 
        "signalR", 
        "expressjs"
    ],
    "subjects":[5,32,40,3]
}
)


db.instructors.insertOne(
    {
    "_id" : 200,
    "firstName" : "Noha",
    "lastName" : "Shehab2",
    "age" : 33.0,
    "salary" : 3600.0,
    "address" : {
        "city" : "cairo",
        "street" : 20.0,
        "building" : 8.0
    }, 
    "courses" : [ 
        "es6", 
        "mvc", 
        "signalR", 
        "expressjs"
    ],
    "subjects":[12,120,30]
}
)


// return with documents --> subjects < 100 ?
   db.instructors.find(
    {
      subjects: {
        $elemMatch : {$lte: 100}
      }
     
    }, //  condition
    {
        firstName:1, 
        subjects:1
    }  // projection
)

/// get insturctors - -> teaches only three courses 

   db.instructors.find(
    {
        courses: {$size: 3}
     
    }, //  condition
    {
        firstName:1, 
        courses:1
    }  // projection
)


////////////////////

db.instructors.find(
    {
        firstName : { $regex: /^noha/ , $options:"i"}
    },
    {
        firstName:1
    }
)


/// instructors --> instructors  commission > salary ?

db.instructors.find(
    {
        $expr: {
            $gt: ["commission", "salary"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)

// use commission of the document ??
db.instructors.find(
    {
        $expr: {
            $gt: ["$commission", "$salary"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)////////////////////

db.instructors.find(
    {
        firstName : { $regex: /^noha/ , $options:"i"}
    },
    {
        firstName:1
    }
)


/// instructors --> instructors  commission > salary ?

db.instructors.find(
    {
        $expr: {
            $gt: ["commission", "salary"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)

// use commission of the document ??
db.instructors.find(
    {
        $expr: {
            $gt: ["$commission", "$salary"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)


/// 
db.instructors.find(
    { 
        commission:{$exists:true},
        $expr: {
            $gt: ["$salary", "$commission"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)


/// 
db.instructors.find(
    { 
        commission:{$exists:true},
        $expr: {
            $gt: ["$salary", "$commission"]
        }
    },
    {
        firstName:1,
        salary:1, 
        commission:1 
    }
)