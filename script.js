// FINAL EVALUATION – STUDENT GRADE SYSTEM

// 1. Crear un array llamado grades con al menos 6 notas.
// 2. Crear un array llamado teachers con nombres de profesores.
// 3. Crear un array llamado subjects con materias.

// 4. Obtener los siguientes elementos del HTML:
// gradeInput
// output
// showGradesBtn
// averageBtn
// searchGradeBtn
// teachersBtn
// bestGradeBtn

let grades = [9, 8.5, 8, 9.5, 10, 9.8];
let teachers = ["Henry", "Jhonny", "Idalia"];
let subjects = ["Matematicas", "Ciencias", "Lenguaje"];
let input = document.getElementById("gradeInput")
let button = document.getElementById("showGradesBtn");
let container = document.getElementById("output");
let button2 = document.getElementById("averageBtn");
let button3 = document.getElementById("searchGradeBtn");
let button4 = document.getElementById("teachersBtn");
let button5 = document.getElementById("bestGradeBtn");
//------------------------------------------------
// FUNCTION 1 – showGrades
//------------------------------------------------
// Mostrar todas las notas.

// Pasos:
// limpiar output
// usar un for para recorrer el array grades
// crear un div por cada nota
// mostrar cada nota dentro del output

button.onclick = function () {
    container.textContent = "";

    for (let i = 0; i <= 0; i++) {
        let div = document.createElement("div");
        div.textContent = grades;
        container.appendChild(div);
        
    }
    
}
    
    






//------------------------------------------------
// FUNCTION 2 – calculateAverage
//------------------------------------------------
// Calcular el promedio de las notas.

// Pasos:
// limpiar output
// crear variable total = 0
// recorrer grades con un loop
// sumar cada nota usando total +=
// calcular el promedio
// mostrar el promedio en pantalla

button2.onclick = function () {
    container.textContent = "";
    let total = 0;
    
    for (let i = 0; i < grades.length; i++) {
        let result = total += grades[i];
        container.textContent = result / grades.length;
        
        
    }
    
}


//------------------------------------------------
// FUNCTION 3 – searchGrade
//------------------------------------------------
// Verificar si una nota existe en el array.

// Pasos:
// limpiar output
// obtener valor del input
// crear variable found = false
// recorrer grades con un loop
// si alguna nota es igual al valor del input
// cambiar found a true
// al final mostrar:
// "Grade found" o "Grade not found"

button3.onclick = function () {
    container.textContent = "";
    let answer = input.value;
    let found = false;

    for (let i = 0; i < grades.length; i++) {
        
        if (answer === grades[i]) {
            found = true;
            
        }
        
        if (found !== true) {
            container.textContent = "Grade not found";
            
        }else if(found === false) {
            container.textContent = "Grade found";
        }
    }

    
}


//------------------------------------------------
// FUNCTION 4 – showTeachers
//------------------------------------------------
// Mostrar profesores con su materia.

// Pasos:
// limpiar output
// usar un loop
// crear un div por cada profesor
// mostrar cada teacher junto a su materia
// Ejemplo: "Teacher [Victor] - Materia [Ingles]"

button4.onclick = function () {
    container.textContent = "";

    for (let i = 0; i < teachers.length; i++) {
        let div = document.createElement("div");
         div.textContent = teachers[i] + "-"  + subjects[i];
         container.appendChild(div);
        

        
    }
   
    
}



//------------------------------------------------
// FUNCTION 5 – highestGrade
//------------------------------------------------
// Encontrar la nota más alta.

// Pasos:
// limpiar output
// crear variable highest = grades[0] (asignamos el primer valor como nota mayor)
// recorrer cada nota de grades con un loop
// si la nota es mayor que highest
// actualizar highest con ese elemento del array
// mostrar la nota más alta

button5.onclick = function () {
    container.textContent = "";
    highest = 0;
    
    for (let i = 0; i < grades.length; i++) {
        
        if (grades[i] > highest) {
            highest = grades[i];
            container.textContent = highest;

            
        }
        
    }

    
}