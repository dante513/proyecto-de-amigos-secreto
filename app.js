// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

        // Función para agregar amigo
        function agregarAmigo() {
            const inputAmigo = document.getElementById('amigo');
            const nombreAmigo = inputAmigo.value.trim();

            // Validar que el campo no esté vacío
            if (nombreAmigo === '') {
                alert('Por favor, ingresa un nombre válido.');
                return;
            }

            // Validar que el nombre no esté duplicado
            if (amigos.includes(nombreAmigo)) {
                alert('Este nombre ya está en la lista.');
                return;
            }

            // Agregar el nombre a la lista
            amigos.push(nombreAmigo);
            
            // Limpiar el input
            inputAmigo.value = '';
            
            // Actualizar la visualización
            mostrarAmigos();
            
            console.log('Amigos agregados:', amigos);
        }

        // Función para mostrar la lista de amigos
        function mostrarAmigos() {
            const listaAmigos = document.getElementById('listaAmigos');
            listaAmigos.innerHTML = ''; // Limpiar lista anterior

            amigos.forEach((amigo, index) => {
                const li = document.createElement('li');
                li.className = 'name-item';
                li.innerHTML = `
                    ${amigo} 
                    <button onclick="eliminarAmigo(${index})" style="
                        float: right; 
                        background: #ff4757; 
                        color: white; 
                        border: none; 
                        border-radius: 5px; 
                        padding: 5px 10px; 
                        cursor: pointer;
                        font-size: 12px;
                    ">Eliminar</button>
                `;
                listaAmigos.appendChild(li);
            });
        }

        // Función para eliminar un amigo
        function eliminarAmigo(index) {
            amigos.splice(index, 1);
            mostrarAmigos();
            console.log('Amigo eliminado. Lista actual:', amigos);
        }

        // Permitir agregar con Enter
        document.getElementById('amigo').addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                agregarAmigo();
            }
        });

        function sortearAmigo() {
            // Validar que hay al menos 2 amigos para sortear
            if (amigos.length < 2) {
                alert('Debes agregar al menos 2 amigos para realizar el sorteo.');
                return;
            }

            // Crear una copia de la lista para no modificar la original
            let amigosSorteados = [...amigos];
            let resultado = [];

            // Algoritmo de sorteo: cada persona da regalo a otra
            for (let i = 0; i < amigos.length; i++) {
                const dador = amigos[i];
                
                // Filtrar opciones válidas (no puede darse regalo a sí mismo)
                let opciones = amigosSorteados.filter(amigo => amigo !== dador);
                
                // Si no hay opciones válidas, reiniciar el sorteo
                if (opciones.length === 0) {
                    // Reiniciar y volver a intentar
                    return sortearAmigo();
                }
                
                // Seleccionar aleatoriamente a quién le dará el regalo
                const indiceAleatorio = Math.floor(Math.random() * opciones.length);
                const receptor = opciones[indiceAleatorio];
                
                // Agregar al resultado
                resultado.push({
                    dador: dador,
                    receptor: receptor
                });
                
                // Remover al receptor de las opciones disponibles
                const indiceReceptor = amigosSorteados.indexOf(receptor);
                amigosSorteados.splice(indiceReceptor, 1);
            }

            // Mostrar el resultado
            mostrarResultado(resultado);
        }

        function mostrarResultado(resultado) {
            const listaResultado = document.getElementById('resultado');
            listaResultado.innerHTML = '<h3 style="color: #2d5016; margin-bottom: 15px;">🎁 Resultado del Sorteo:</h3>';
            
            resultado.forEach((asignacion, index) => {
                const li = document.createElement('li');
                li.className = 'result-item';
                li.innerHTML = `
                    <span style="color: #667eea;">${asignacion.dador}</span> 
                    → regala a → 
                    <span style="color: #ff6b6b;">${asignacion.receptor}</span>
                `;
                listaResultado.appendChild(li);
            });

            // Mostrar la sección de resultados
            listaResultado.style.display = 'block';
            
            // Agregar botón para nuevo sorteo
            const botonNuevo = document.createElement('button');
            botonNuevo.textContent = '🔄 Nuevo Sorteo';
            botonNuevo.style.cssText = `
                background: #27ae60;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 25px;
                cursor: pointer;
                margin-top: 15px;
                font-size: 14px;
            `;
            botonNuevo.onclick = sortearAmigo;
            listaResultado.appendChild(botonNuevo);
        }
