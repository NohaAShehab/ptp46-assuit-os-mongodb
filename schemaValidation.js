

// No validation 

// NoSQL ---> Not Only SQL 



db.getCollectionInfos({name: "insturctors"})



/// create collection 


db.createCollection({name: "products"})


// add validation schema while creating the collection ??

db.createCollection("products", 
    {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"}
                }

            }

        }

    } // 
)

db.getCollectionInfos({name: "products"})


db.products.insertOne({
    productName: "Laptop", 
    price: 1000
});


db.products.insertOne({
    productName: "Laptop", 
    price: 1000, 
    color: "red"
});




/// I'v created the collection , I need to modify its schema ??

db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"},
                    color: {enum : ['red','blue', 'black']}
                }
            }
        }

    } )

db.products.insertOne({
    productName: "Laptop", 
    price: 2554, 
    color: "orange"
});


///


db.products.updateOne(
    {
        color: "orange"
    }, 
    {
        $set: {color: "yellow"}
    }
)


//////




db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                required: ["productName", "price"],
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"},
                    color: {enum : ['red','blue', 'black']}
                }
            }
        }

    } )

db.products.insertOne({color:'red'})



//// prevent adding extra properties 
db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                required: ["productName", "price"],
                additionalProperties:false,
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"},
                    color: {enum : ['red','blue', 'black']}
                }
            }
        }

    } )

    // if you set additionalProperties - False ---> You must define the _id in properties 


    db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                required: ["productName", "price"],
                additionalProperties:false,
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"},
                    color: {enum : ['red','blue', 'black']}, 
                    _id: {} // object id 
                }
            }
        }

    } )


    /// id ==> is number ?
        db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                required: ["productName", "price"],
                additionalProperties:false,
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number"},
                    color: {enum : ['red','blue', 'black']}, 
                    _id: {bsonType : "number"}
                }
            }
        }

    } )


    // set minimum price 

          db.products.runCommand('collMod', {
        validator:{
            $jsonSchema: {
                bsonType: "object" , 
                required: ["productName", "price"],
                additionalProperties:false,
                properties: {
                    productName :  {bsonType: "string"},
                    price :{bsonType : "number", minimum:10},
                    color: {enum : ['red','blue', 'black']}, 
                    _id: {bsonType : "number"}
                }
            }
        }

    } )