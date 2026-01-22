

// do commulative actions on data 

// sum, min, max, avg, count 
// join data from different table, grouping 


db.instructors.find({}, {})

db.instructors.aggregate([])

// ----> aggregate filter documents based on condtion ?

db.instructors.find({_id: {$type:'number'}}, {})
 
db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
]) 
/*************************************************************/
// pipeline  --> 

db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:1, lastName:1
        }
    }
])

db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    }
]) 

//
db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 
        }
    }
]) 

// create view --> 

db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 
        }
    }, 
    {
        $out: "instructors_copy"

    }
]) 


db.instructors.aggregate([

    {
        $match : {_id: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 ,
            _id:0 // don't do this 
        }
    }, 
    {
        $out: "instructors_copy2" // mongodb will generate _id : objectID() for the saved documents 

    }
]) 

// in sql --> select salary*.8 as net salary from instructors ?

db.instructors.aggregate([

    {
        $match : {salary: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        // in projection you control the way you retrieve and display data 
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 ,
            netSalary: {$multiply :["salary", .8]}
            
        }
    }
]) 
db.instructors.aggregate([

    {
        $match : {salary: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        // in projection you control the way you retrieve and display data 
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 ,
            netSalary: {$multiply :["salary", .8]}
            
        }
    }
]) 

//

db.instructors.aggregate([

    {
        $match : {salary: {$type:'number'}}
    }, // _id: number 
    {
        $sort: {
            firstName:-1, lastName:-1
        }
    },  // 2nd stage 
    {
        // in projection you control the way you retrieve and display data 
        $project:{
            firstName:1,
            lastName:1,
            age:1,
            salary:1 ,
            netSalary: {$multiply :["$salary",2]}
            
        }
    }
]) 

// getting all instructors  --> group by age ??

db.instructors.aggregate([

    {
        $match : {age: {$exists:true}}
    }, // _id: number 
    {
        $group:{
            _id: "$age" , // the grouping _id
            count: {$sum: 1}, // count number of instructor per age
        }
    }
]) 

///

db.instructors.aggregate([

    {
        $match : {age: {$exists:true}}
    }, // _id: number 
    {
        $group:{
            _id: "$age" , // the grouping _id
            count: {$sum: 1}, // count number of instructor per age
            totalSalaries: {$sum: "$salary"}
         }
    }
]) 
db.instructors.aggregate([

    {
        $match : {age: {$exists:true}}
    }, // _id: number 
    {
        $group:{
            _id: "$age" , // the grouping _id
            count: {$sum: 1}, // count number of instructor per age
            totalSalaries: {$sum: "$salary"}
         }
    }
]) 



db.instructors.aggregate([

    {
        $match : {age: {$exists:true}}
    }, // _id: number 
    {
        $group:{
            _id: "$age" , // the grouping _id
            count: {$sum: 1}, // count number of instructor per age
            totalSalaries: {$sum: "$salary"},
            minSalary: {$min: "$salary"},
            maxSalary: {$max: "$salary"},
            avgSalary : {$avg : "$salary"}
         }
    }
]) 

// get data from different collections 

db.instructors.aggregate([
    {
        $match:{subjects:{$exists:true}}
    },
    {
        // ask subjects collection about 
        $lookup:{
            from: "subjects", // collection name I want to get data from 
            localField: 'subjects', // field name --> represent relation in instructors collection 
            foreignField: "_id",
            as: "instructor_courses"
        }
    }
])


db.instructors.aggregate([
    {
        $match:{subjects:{$exists:true}}
    },
    {
        // ask subjects collection about 
        $lookup:{
            from: "subjects", // collection name I want to get data from 
            localField: 'subjects', // field name --> represent relation in instructors collection 
            foreignField: "_id",
            as: "instructor_courses"
        }
    }, 
    {
        $project:{
            firstName:1, 
            lastName:1 ,
            instructor_courses:1 

        }
    }
])



db.instructors.aggregate([
    {
        $match:{subjects:{$exists:true}}
    },
    {
        // ask subjects collection about 
        $lookup:{
            from: "subjects", // collection name I want to get data from 
            localField: 'subjects', // field name --> represent relation in instructors collection 
            foreignField: "_id",
            as: "instructor_courses"
        }
    }, 
    {
        $project:{
            firstName:1, 
            lastName:1 ,
            instructor_courses:"$instructor_courses.name" 

        }
    }
]).forEach((document)=>{
    subjects = ""
    document.instructor_courses.forEach((sub)=>{
            subjects += ` ${sub}`
    });
    print(`${document.firstName} : ${subjects}`)
})