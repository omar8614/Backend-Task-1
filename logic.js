const fs = require("fs")

// The user enters the data of 10 people (id,first name,last name, age and city)

const addPerson = (id, fname, lname, age, city) => {
  const allData = loadInfo()

  const duplicatedData = allData.filter((obj) => {
    return obj.id === id
  })

  if (duplicatedData.length == 0) {
    allData.push({
      id: id,
      fname: fname,
      lname,
      age: age,
      city: city,
    })

    saveData(allData)
  } else {
    console.log("ERROR: DUPLICATED DATA")
  }
}

const loadInfo = () => {
  try {
    const dataJson = fs.readFileSync("data.json").toString()
    return JSON.parse(dataJson)
  } catch {
    return []
  }
}

const saveData = (allData) => {
  const allDataJson = JSON.stringify(allData)
  fs.writeFileSync("data.json", allDataJson)
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can view the data of all people or view the data of a specific person

const readData = (id) => {
  const allData = loadInfo()

  if (id === undefined) {
    console.log(allData)
    return
  }

  const itemNeeded = allData.find((obj) => {
    return obj.id == id
  })

  if (itemNeeded) {
    console.log(itemNeeded)
  } else {
    console.log("ID NEEDED NOT FOUND")
  }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can delete all people or delete a specific person

const deleteData = (id) => {
  const allData = loadInfo()

  if (id === undefined) {
    saveData([])
    return
  }

  const keptData = allData.filter((obj) => {
    return obj.id !== id
  })
  saveData(keptData)
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// The user can view full name (first name + last name) and the city of each person

const listData = () => {
  const allData = loadInfo()
  allData.forEach((obj) => {
    console.log(
      "Full Name: " + obj.fname + " " + obj.lname,
      ", City: " + obj.city,
    )
  })
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

module.exports = {
  addPerson,
  readData,
  deleteData,
  listData,
}
