

/**
 * 
 *  wiredTiger --> engine --> used to perform all processes in db 
 *  --> js env. 
 * 
 */

db.instructors.find().constructor.name  // cursor --> place contain query result


db.instructors.find().forEach(element => {
    print(element)
});


// in js ?
arr = [324,43, 2442]
arr.forEach((element)=>{
    console.log(`element = ${element}`)
})



db.instructors.find().forEach(element => {
    print(`element : ${element}`)
});


// mongodb --> implemented forEach --> inside cursor 
db.instructors.find().forEach(element => {
    print(`element : ${element.firstName}`)
});


// array function in js --> e6 map, filter , ===> 
// mongo cast cursor to Array 


query_res = db.instructors.find().toArray()

print(query_res.constructor.name)


// min, max . count 

summ =0
min =78986565
max = 0

db.instructors.find().forEach((document)=>{
    salary = document.salary
    summ += salary
})


print(`total summ: ${summ}`)

/// db --> ids --> integers --> scale up ?? --> ranges 
// modify datatypes of ids  --> 
// add new field for id --> 

// int, bigint // 


// uuid in mysql

///************** element operators ?? */

summ=0
db.instructors.find(
    {
        salary : {$exists:true }
    },
    {
        salary:1
    }
).forEach((document)=>{
    salary = document.salary
    summ += salary
})


print(`total summ: ${summ}`)

// limit salary --> number ??
summ=0
db.instructors.find(
    {
        salary : {$type:'number' }
    },
    {
        salary:1
    }
).forEach((document)=>{
    salary = document.salary
    summ += salary
})


print(`total summ: ${summ}`)


