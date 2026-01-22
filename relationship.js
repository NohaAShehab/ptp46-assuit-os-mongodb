

//


obj = {
    "_id" : 8.0,
    "firstName" : "mazen",
    "lastName" : "mohammed",
    "age" : 21.0,
    "salary" : 7040.0,
    "address" : {
        "city" : "Ismailia",
        "street" : 10.0,
        "building" : 8.0
    }, // embedded --> relation 
    "courses" : [ 
        "asp.net", 
        "mvc", 
        "EF"
    ],
    "subjects" : [ 
        3, 
        5
    ] /// relationship --> using referencing 
}


db.instructors.updateOne({},
    {
        $set: {
            firstName: "test",
            "address.city" : "Assuit",
            'subject.0':1
       





 }
    }
)





/// relationship 

/**
 * students= [{_id:1 , name:"test"}, {}]
 * 
 * 
 * courses = [{_id:3, name='python'}]
 * 
 * 
 * 
 * student study many courses, course is studied by many students
 * 
 * -------------------------------------one collection 
 * 
 * students= [{_id:1 , name:"test", courses:[{_id:3, name:'dd' }]}, {}]
 * 
 * -----------------------one collection
 * courses = [{_id:3, name='python', students:[{}, {}]}]
 * 
 * ---------------------------
 *  * students= [{_id:1 , name:"test", courses:[{_id:3, name:'dd' }]}, {}]
 *    courses = [{_id:3, name='python', students:[{}, {}]}]
 * 
 * // referencing 
 * ----------------
 *  * courses = [{_id:3, name='python', students:[2,3,4]}]  
 *  * courses = [{_id:3, name='python', students:[{id_2, name:'test'}, {}]}]
 *  // add parts of data 90% wouldn't be change 
 * students= [{_id:1 , name:"test"}, {}]
 * 
 * 
 * 
 * 
 * 
 * 
 */







/// I need instructor name with subject they teach ??

db.instructors.find({}, {
    firstName:1,
    subjects:1 
}).forEach(element => {
    print(`firstName: ${element.firstName}, subjects: ${element.subjects}`)
    
});



/// getting data form different collections


db.instructors.find({
    subjects: {$exists:true}
}, {
    firstName:1,
    subjects:1 
}).forEach(element => {
    all_subjects = ''
    inst_subjects = element.subjects
    inst_subjects.forEach((sub)=>{ // sub -->id
        // get subject from collection 
        ss = db.subjects.findOne({_id:sub})
        if(ss){
            all_subjects += ` ${ss.name}` 
        }
        
    })
    print(`firstName: ${element.firstName}, subjects: ${all_subjects}`)
    
});


// complexity of algorithm --> o(n),,, 


// before getting instructors 

subjects = db.subjects.find({}, {_id:1, name:1}).toArray()

db.instructors.find({
    subjects: {$exists:true}
}, {
    firstName:1,
    subjects:1 
}).forEach(element => {
    all_subjects = ''
    inst_subjects = element.subjects
    inst_subjects.forEach((sub)=>{ // sub -->id
        // get subject from array 
        ss = subjects.find(subb=> subb._id==sub)
        if(ss){
            all_subjects += ` ${ss.name}` 
        }
        
    })
    print(`firstName: ${element.firstName}, subjects: ${all_subjects}`)
    
});








