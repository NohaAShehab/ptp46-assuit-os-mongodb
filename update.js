
/**
 * 
 * update ==> update values of fields
 * 
 * alter table add column
 * no schema, if you need to add new field for the document --> update
 * 
 * --alter table rename column 
 * 00-> update 
 * 
 * 
 * remove field from document  --> alter table 
 * 
 * 
 * 
 */
// update value of existing field 
db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $set: {firstName: "Noha", lastName: "Shehab"}
    } // update action 
)

// add email to the document ??

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $set: {email: "noha@gmail.com"} // if document contains the field, update value if not add key:value
    } // update action 
)

///

db.instructors.updateOne(
    {
        _id:700
    },  // condition of object you need to get so you can update
    {

        $set: {email: "noha@gmail.com"} // if document contains the field, update value if not add key:value
    } // update action 
)


// upsert  --> if document doesn't exist --> insert it ??

db.instructors.updateOne(
    {
        _id:700
    },  // condition of object you need to get so you can update
    {

        $set: {email: "noha@gmail.com"} // if document contains the field, update value if not add key:value
    },  // update action 
    {
        upsert: true  //create document if not exists 

    } // update options 
)
/************************************ Rename field */

// field rename ?? email ==> userEmail ??

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $rename: {email: "userEmail"} 
    },  // update action 
    {
        upsert: true  //create document if not exists 

    } // update options 
)

/// ***************** remove field from document 


db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $unset: {userEmail: "any value "} 
    }
)


obj = {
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

/// -----------> numbers  inc ??

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $inc: {salary: 1000} 
    }
)

// ************************ $max, $min

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $max: {salary: 66666}  // if value of salary < 66666 --> update with 66666
    }
)


///******************** updating values in embedded objects ??****************** */

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $set: {'address.city': "Alex"} 
    }
)

db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $set: {'address.location': "Anyyy"} 
    }
)


/***************************** Array ********************/


// 1- update existing element in the array 
// 1.1 - I know the index of the element
db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $set: {'courses.0': "Ecam Script 6"} 
    }
)

// 1.2 - regradeless the position of es6 in array  00> update it to be Ecma Script 6  

db.instructors.updateMany(
    {
        _id:7,
        courses: "es6"
    },  // condition of object you need to get so you can update
    {

        $set: {'courses.$': "Ecma Script 6"} 
    }
)

//-- add item to the array 
  db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $addToSet: {'courses' :"machine learning"}  // add item to the array if not exists in ... 
    }
)

// I need to add item to array ---> 

  db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        $push: {'courses' :"deep learning"} 
    }
)

// you need to remove element from the array 

 // 1- $pop 


   db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        // MongoServerError: Expected a number in: courses: "deep learning"

        $pop: {'courses' :"deep learning"} 
    }
)




   db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        // MongoServerError: Expected a number in: courses: "deep learning"

        $pop: {'courses' :2}   // $pop expects 1 or -1, found: 2
    }
)



   db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {

        // MongoServerError: Expected a number in: courses: "deep learning"

        $pop: {'courses' :1}   // $pop expects 1 or -1, found: 2
    }
)

// I need to remove element ---> 


   db.instructors.updateOne(
    {
        _id:7
    },  // condition of object you need to get so you can update
    {


        $pull: {'courses' :"deep learning"}   
    }
)


/// delete 

db.instructors.deleteOne({
    _id: 7
})