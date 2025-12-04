// Rellena el select de país de forma dinámica
function cargarPaises() {
    const paisSelect = document.getElementById("pais");
    const paises = [
        "Selecciona una opción",
        "México",
        "Argentina",
        "Chile",
        "Colombia",
        "España",
        "Perú",
        "Estados Unidos",
        "Otro"
    ];

    paisSelect.innerHTML = "";

    paises.forEach((pais, index) => {
        const option = document.createElement("option");
        option.value = index === 0 ? "" : pais;
        option.textContent = pais;
        paisSelect.appendChild(option);
    });
}

// Limpia todos los mensajes de error
function limpiarErrores() {
    const errorSpans = document.querySelectorAll(".error-msg");
    errorSpans.forEach((span) => {
        span.textContent = "";
    });

    const camposConError = document.querySelectorAll(".input-error");
    camposConError.forEach((campo) => {
        campo.classList.remove("input-error");
    });

    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    formMessage.classList.remove("error", "success");
}

// Muestra un error en un campo específico
function mostrarError(idCampo, mensaje) {
    const campo = document.getElementById(idCampo);
    const errorSpan = document.getElementById("error-" + idCampo);

    if (campo) {
        campo.classList.add("input-error");
    }

    if (errorSpan) {
        errorSpan.textContent = mensaje;
    }
}

// Validación principal del formulario
function validarFormulario(event) {
    event.preventDefault();
    limpiarErrores();

    const formMessage = document.getElementById("formMessage");
    let esValido = true;

    // Obtener valores
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");
    const telefono = document.getElementById("telefono");
    const pais = document.getElementById("pais");
    const identificacion = document.getElementById("identificacion");
    const comentarios = document.getElementById("comentarios");

    // Radios tipoEntrada
    const tipoEntradaRadios = document.querySelectorAll('input[name="tipoEntrada"]');
    // Checkboxes talleres
    const talleresChecks = document.querySelectorAll('input[name="talleres"]:checked');

    // Validar nombre (obligatorio)
    if (!nombre.value.trim()) {
        mostrarError("nombre", "El nombre es obligatorio.");
        esValido = false;
    }

    // Validar email (obligatorio y formato)
    if (!email.value.trim()) {
        mostrarError("email", "El correo electrónico es obligatorio.");
        esValido = false;
    } else if (!email.checkValidity()) {
        mostrarError("email", "Ingresa un correo electrónico válido.");
        esValido = false;
    }

    // Validar teléfono (obligatorio y 10 dígitos)
    const telefonoValor = telefono.value.trim();
    const telefonoRegex = /^\d{10}$/;

    if (!telefonoValor) {
        mostrarError("telefono", "El teléfono es obligatorio.");
        esValido = false;
    } else if (!telefonoRegex.test(telefonoValor)) {
        mostrarError("telefono", "El teléfono debe tener exactamente 10 dígitos numéricos.");
        esValido = false;
    }

    // Validar país (obligatorio)
    if (!pais.value) {
        mostrarError("pais", "Selecciona un país.");
        esValido = false;
    }

    // Validar tipo de entrada (radio obligatorio)
    let tipoEntradaSeleccionado = false;
    tipoEntradaRadios.forEach((radio) => {
        if (radio.checked) {
            tipoEntradaSeleccionado = true;
        }
    });

    if (!tipoEntradaSeleccionado) {
        const errorTipoEntrada = document.getElementById("error-tipoEntrada");
        if (errorTipoEntrada) {
            errorTipoEntrada.textContent = "Selecciona un tipo de entrada.";
        }
        esValido = false;
    }

    // Talleres: en el ejercicio no dice que sean obligatorios,
    // pero podemos dejar el campo sin validación obligatoria.
    // Solo ejemplo de mensaje si se quiere obligar a elegir uno:
    /*
    if (talleresChecks.length === 0) {
        const errorTalleres = document.getElementById("error-talleres");
        if (errorTalleres) {
            errorTalleres.textContent = "Selecciona al menos un taller.";
        }
        esValido = false;
    }
    */

    // Validar archivo de identificación (obligatorio y tipo)
    if (!identificacion.files || identificacion.files.length === 0) {
        mostrarError("identificacion", "Debes subir un archivo de identificación.");
        esValido = false;
    } else {
        const archivo = identificacion.files[0];
        const nombreArchivo = archivo.name.toLowerCase();
        const tipoArchivo = archivo.type;

        const esPDF = tipoArchivo === "application/pdf" || nombreArchivo.endsWith(".pdf");
        const esImagen =
            tipoArchivo.startsWith("image/") ||
            nombreArchivo.match(/\.(jpg|jpeg|png|gif)$/i);

        if (!esPDF && !esImagen) {
            mostrarError(
                "identificacion",
                "El archivo debe ser un PDF o una imagen (JPG, PNG, GIF)."
            );
            esValido = false;
        }
    }

    // Comentarios: opcional, pero como ejemplo se podría limitar la longitud.
    if (comentarios.value.length > 500) {
        mostrarError("comentarios", "Los comentarios no deben exceder 500 caracteres.");
        esValido = false;
    }

    // Mostrar mensaje final
    if (!esValido) {
        formMessage.textContent = "Por favor corrige los errores marcados en el formulario.";
        formMessage.classList.add("error");
        return;
    }

    // Si todo es válido:
    formMessage.textContent = "¡Registro enviado correctamente! Gracias por completar el formulario.";
    formMessage.classList.add("success");

    // Aquí podrías enviar el formulario al servidor con fetch/AJAX.
    // Por ahora solo lo reiniciamos después de un pequeño tiempo.
    setTimeout(() => {
        document.getElementById("registroForm").reset();
        limpiarErrores();
    }, 1500);
}

// Inicializar al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    cargarPaises();

    const form = document.getElementById("registroForm");
    form.addEventListener("submit", validarFormulario);
});
