// 1️⃣ Suma de tres valores constantes
function sumarValores() {
  const a = 10, b = 15, c = 19;
  const suma = a + b + c;
  document.getElementById("resultadoSuma").textContent =
    `La suma de los valores constantes es: ${suma}`;
}

// 2️⃣ Cuadrado de un número
function calcularCuadrado() {
  const num = parseFloat(document.getElementById("numCuadrado").value);
  if (isNaN(num)) {
    alert("Por favor ingrese un número válido");
    return;
  }
  const cuadrado = num ** 2;
  document.getElementById("resultadoCuadrado").textContent =
    `El cuadrado de ${num} es: ${cuadrado}`;
}

// 3️⃣ Promedio de calificaciones
function calcularPromedio() {
  const nombre = document.getElementById("nombreEstudiante").value;
  const n1 = parseFloat(document.getElementById("nota1").value);
  const n2 = parseFloat(document.getElementById("nota2").value);
  const n3 = parseFloat(document.getElementById("nota3").value);

  if (!nombre || isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    alert("Complete todos los campos correctamente.");
    return;
  }

  const promedio = ((n1 + n2 + n3) / 3).toFixed(2);
  document.getElementById("resultadoPromedio").textContent =
    `El promedio de ${nombre} es: ${promedio} puntos.`;
}

// 4️⃣ Conversión de unidades
function convertirMetros() {
  const metros = parseFloat(document.getElementById("valorMetros").value);
  if (isNaN(metros)) {
    alert("Ingrese un valor válido en metros");
    return;
  }
  const centimetros = metros * 100;
  const kilometros = metros / 1000;
  document.getElementById("resultadoConversion").textContent =
    `${metros} metros equivalen a ${centimetros.toLocaleString()} cm y ${kilometros} km.`;
}

// 5️⃣ Comparación de dos valores
function compararValores() {
  const val1 = parseFloat(document.getElementById("valor1").value);
  const val2 = parseFloat(document.getElementById("valor2").value);

  if (isNaN(val1) || isNaN(val2)) {
    alert("Ingrese ambos números correctamente.");
    return;
  }
  if (val1 === val2) {
    alert("Los números no pueden ser iguales.");
    return;
  }

  const mayor = val1 > val2 ? val1 : val2;
  const menor = val1 < val2 ? val1 : val2;
  const diferencia = Math.abs(val1 - val2);

  document.getElementById("resultadoComparacion").textContent =
    `El número mayor es ${mayor}, el menor es ${menor}, y su diferencia es ${diferencia}.`;
}
