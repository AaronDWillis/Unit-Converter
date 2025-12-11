/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const container = document.getElementById("container")
// let render = ""

function calculation () {
        container.innerHTML = null
        let input = Number(document.getElementById("input").value)

        const multipliers = { length: 3.281, volume: 0.264, mass: 2.204 };

        const result = {
        feet:      input * multipliers.length,
        meter:     input / multipliers.length,
        gallon:    input * multipliers.volume,
        liter:     input / multipliers.volume,
        pound:     input * multipliers.mass,
        kilogram:  input / multipliers.mass
        };

        output(input, result.feet, result.meter, "meters", "feet", "Length")
        output(input, result.gallon, result.liter, "liters", "gallons", "Volume")
        output(input, result.pound, result.kilogram, "kilograms", "pounds", "Mass")
}

function output (num1, num2, num3, unit1, unit2, type) {
        container.innerHTML += `<div class="output"><h3>${type} (${unit1}/${unit2})</h3><p class="units">${num1.toFixed(3)} ${unit1} = ${num2.toFixed(3)} ${unit2} | ${num1.toFixed(3)} ${unit2} = ${num3.toFixed(3)} ${unit1}</p></div>`
}