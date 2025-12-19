# Comparador de Números - Módulo 4 Lección 6

## Curso
**DESARROLLO DE APLICACIONES FRONT-END TRAINEE V2.0**  
Código: RTD-24-01-06-0021-1

## Descripción
Aplicación web que encuentra el mayor y menor de 3 números ingresados por el usuario, utilizando el algoritmo de Ordenamiento Burbuja (Bubble Sort).

## Funcionalidades

- Solicita 3 números al usuario mediante `prompt()`
- Almacena los números en un array como valores flotantes
- Verifica si los 3 números son iguales
- Ordena los números usando Ordenamiento Burbuja
- Identifica el número mayor y menor
- Muestra resultados en pantalla

## Algoritmo: Ordenamiento Burbuja

El **Ordenamiento Burbuja** es un algoritmo de ordenamiento simple que:

1. Compara elementos adyacentes
2. Intercambia elementos si están en el orden incorrecto
3. Repite el proceso hasta que la lista esté ordenada
4. Usa un bucle `do-while` para continuar hasta que no haya más intercambios

### Funcionamiento

```
Entrada: [5, 2, 8]
Iteración 1: [2, 5, 8] (intercambió 5 y 2)
Iteración 2: [2, 5, 8] (sin cambios, lista ordenada)
Resultado: Menor = 2, Mayor = 8
```

## Conceptos Utilizados

- **Arrays** - Almacenamiento de múltiples valores
- **Bucle for** - Iteración para solicitar números
- **Bucle do-while** - Implementación del ordenamiento burbuja
- **parseFloat()** - Conversión a números flotantes
- **array.push()** - Agregar elementos al array
- **Operador ===** - Comparación estricta
- **Intercambio de variables** - Algoritmo de ordenamiento
- **array.join()** - Convertir array a cadena
- **array.length** - Tamaño del array
- **document.write()** - Salida en HTML
- **console.log()** - Salida en consola

## Casos Especiales

### Caso 1: Números Diferentes
```
Entrada: 5, 2, 8
Salida: Menor = 2, Mayor = 8
```

### Caso 2: Números Iguales
```
Entrada: 5, 5, 5
Salida: Los tres números son iguales (Valor: 5)
```

### Caso 3: Números Negativos
```
Entrada: -3, 7, -1
Salida: Menor = -3, Mayor = 7
```

## Estructura del Código

1. **Declaración del array vacío**: `var lista = []`
2. **Solicitud de números con for**: 3 iteraciones (i=0, i=1, i=2)
3. **Conversión a flotante**: `parseFloat(num)`
4. **Agregar al array**: `lista.push(num)`
5. **Verificación de igualdad**: Comparar los 3 elementos
6. **Ordenamiento Burbuja con do-while**: Intercambio de elementos
7. **Identificación de menor y mayor**: Primer y último elemento del array ordenado
8. **Salida de resultados**: Consola y HTML

## Estructura del Proyecto

```
Modulo4-Leccion6/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── media/
├── index.html
└── README.md
```

## Uso

1. Abrir `index.html` en el navegador
2. Ingresar 3 números cuando se soliciten
3. Ver el resultado del ordenamiento
4. Observar el número mayor y menor
