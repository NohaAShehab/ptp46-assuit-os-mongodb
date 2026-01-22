db.getCollection('product').find({}).count()


/// get documents

db.product.find({brand_name:"Club"})


/// information about the executed query ?
db.product.find({brand_name:"Club"}).explain('executionStats')

db.product.createIndex({brand_name:1})



db.product.dropIndex({brand_name:1})
