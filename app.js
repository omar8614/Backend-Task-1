const yargs = require("yargs")
const logic = require("./logic.js")

// The user enters the data of 10 people (id,first name,last name, age and city)

yargs.command({
  command: "add",

  describe: "to add an item",

  builder: {
    fname: {
      describe: "This is the first name description in add command",
      demandOption: true,
      type: "string",
    },
    lname: {
      describe: "This is the last name description in add command",
      demandOption: true,
      type: "string",
    },
  },

  handler: (x) => {
    logic.addPerson(x.id, x.fname, x.lname, x.age, x.city)
  },
})

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can view the data of all people or view the data of a specific person

yargs.command({
  command: "read",

  describe: " to read an item ",

  handler: (x) => {
    logic.readData(x.id)
  },
})

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can delete all people or delete a specific person

yargs.command({
  command: "delete",

  describe: "to delete an item",

  handler: (x) => {
    logic.deleteData(x.id)
  },
})

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can view full name (first name + last name) and the city of each person

yargs.command({
  command: "list",

  describe: "to list data",

  handler: (x) => {
    logic.listData(x.id)
  },
})

yargs.parse()

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* Suggested terminal input for task testing:

Test No.1:

(a) Entering the data of 10 people: 

node app.js add --fname="Ali" --lname="Ahmed" --city="Cairo" --age="35" --id="1"
node app.js add --fname="Sami" --lname="Mohamed" --city="Giza" --age="32" --id="2"
node app.js add --fname="Reda" --lname="Sameh" --city="Alex" --age="30" --id="3"
node app.js add --fname="Kareem" --lname="Gamal" --city="Aswan" --age="36" --id="4"
node app.js add --fname="Essam" --lname="Tarek" --city="Assiut" --age="28" --id="5"
node app.js add --fname="Ziad" --lname="Ayman" --city="Fayoum" --age="26" --id="6"
node app.js add --fname="Ossama" --lname="Rady" --city="Luxor" --age="29" --id="7"
node app.js add --fname="Amir" --lname="Zain" --city="Suez" --age="33" --id="8"
node app.js add --fname="Amr" --lname="Waleed" --city="Damietta" --age="37" --id="9"
node app.js add --fname="Magdy" --lname="Emad" --city="Qena" --age="31" --id="10"


(b) Entering the data of someone with a duplicated id: 

node app.js add --fname="Adham" --lname="Salah" --city="Sohag" --age="26" --id="5"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Test No.2:

(a) Viewing the data of all people:

node app.js read


(b) Viewing the data of a specific person:

node app.js read --id="5"


(c) Viewing the data of someone who is not found in the database:

node app.js read --id="11"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Test No.3:

(a) Deleting the data of all people:

node app.js delete

(b) Deleting the data of a specific person:

node app.js delete --id="3"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Test No.4:

Viewing full name (first name + last name) and the city of each person:

node app.js list

*/
