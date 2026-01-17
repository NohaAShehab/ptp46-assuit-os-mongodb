# Notes and Full Illustration

This file merges the short notes and the full illustration into one place.
It explains what each file contains and why it exists.

## `intro.js`

Quick notes:

- MongoDB shell notes about databases, BSON, and `_id`.
- Examples of `insertOne`, `insertMany`, and basic `find` queries.
- Demonstrates projections, including excluding `_id`.
- Includes an instructor dataset and sample inserts.

Full illustration:

- Database basics: default `test` database, how databases are created on first
  write, and the `show dbs` command.
- Storage concepts: JSON vs BSON, extra BSON types, and how data is stored.
- Document inserts: examples of `insertOne` and `insertMany`.
- Collection usage: `use iti` to select/create a database and
  `db.students.find()` to list documents.
- `_id` behavior: automatic generation of primary key `_id`.
- Demo dataset: a large `instructorsArray` with embedded documents, arrays, and
  multiple instructor records.
- Queries:
  - `find()` and `findOne()`
  - projection to include/exclude fields (including hiding `_id`)
  - filtered query examples with projection
- Cursor usage hints: `toArray`, `length`, and iterating to print documents.

## `instructorsArray.js`

Quick notes:

- Standalone JavaScript array of instructor objects.
- Records include `_id`, names, age, salary, address, and courses.
- Intended for bulk insert demos.

Full illustration:

- `instructorsArray` is a JavaScript array.
- Each object includes:
  - `_id`, `firstName`, `lastName`, `age`, `salary`
  - `address` with `city`, `street`, `building`
  - `courses` array
- Intended as a dataset for bulk inserts into MongoDB.

## `users.json`

Quick notes:

- Simple JSON document containing a `data` array.
- Two user records with `name`, `track`, and `id`.

Full illustration:

- A small JSON document with a `data` array.
- Two records.
- Each has `name`, `track`, and `id`.

## Relationship Between Files

- `intro.js` is the main lecture/notes file and contains both theory and demo
  commands.
- `instructorsArray.js` is the extracted dataset from `intro.js` for reuse.
- `users.json` is a small separate dataset for simple exercises or imports.

