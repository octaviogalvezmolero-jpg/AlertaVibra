// AlertaVibra. — JavaScript principal
// Un solo archivo para todas las páginas: cada bloque se ejecuta solo si sus elementos existen.

document.addEventListener("DOMContentLoaded", () => {

  // ===== index.html: INTERACTIVIDAD DEL SIMULADOR =====
  if (document.getElementById("sim-preview-card")) {
    const nightModeCheckbox = document.getElementById('night-mode');
    const simPreviewCard = document.getElementById('sim-preview-card');
    const simStateAlert = document.getElementById('sim-state-alert');
    const simStateSafe = document.getElementById('sim-state-safe');
    const btnEstoyASalvo = document.getElementById('btn-estoy-a-salvo');
    const btnNecesitoAyuda = document.getElementById('btn-necesito-ayuda');
    const btnRepetirSim = document.getElementById('btn-repetir-sim');
    const modalAyuda = document.getElementById('modal-ayuda');
    const closeModalAyuda = document.getElementById('close-modal-ayuda');
    const btnCerrarAyuda = document.getElementById('btn-cerrar-ayuda');
    const emergencySelect = document.getElementById('emergency-type');
    const intensitySelect = document.getElementById('intensity');
    const simAlertTitle = document.getElementById('sim-alert-title');
    const simAlertDesc = document.getElementById('sim-alert-desc');
    const simWaveCaption = document.getElementById('sim-wave-caption');
    const tabs = document.querySelectorAll('.sim-tabs .tab');
    const simProfileTag = document.getElementById('sim-profile-tag');

    // 1. Modo nocturno en el simulador
    nightModeCheckbox.addEventListener('change', () => {
      simPreviewCard.classList.toggle('night-active', nightModeCheckbox.checked);
    });

    // 2. Confirmación "Estoy a salvo" (muestra check grande)
    btnEstoyASalvo.addEventListener('click', () => {
      simStateAlert.classList.add('is-hidden');
      simStateSafe.classList.remove('is-hidden');
    });

    // 3. Ventana "Necesito ayuda"
    btnNecesitoAyuda.addEventListener('click', () => {
      modalAyuda.classList.add('is-open');
    });

    function cerrarVentanaAyuda() {
      modalAyuda.classList.remove('is-open');
    }

    closeModalAyuda.addEventListener('click', cerrarVentanaAyuda);
    btnCerrarAyuda.addEventListener('click', cerrarVentanaAyuda);
    modalAyuda.addEventListener('click', (e) => {
      if (e.target === modalAyuda) cerrarVentanaAyuda();
    });

    // 4. Actualizar textos según tipo de emergencia e intensidad
    const emergencyData = {
      sismo: {
        title: 'Alerta de sismo',
        desc: 'Aléjate de ventanas y objetos que puedan caer. Ubícate en una zona de seguridad.',
        pattern: 'Tres pulsos largos'
      },
      incendio: {
        title: 'Alerta de incendio',
        desc: 'Evacúa de inmediato usando las salidas de emergencia. No utilices ascensores.',
        pattern: 'Pulsos rápidos continuos'
      },
      evacuacion: {
        title: 'Orden de evacuación',
        desc: 'Dirígete con calma al punto de reunión asignado siguiendo las rutas señalizadas.',
        pattern: 'Dos pulsos cortos y uno largo'
      }
    };

    function actualizarSimulacion() {
      const tipo = emergencySelect.value;
      const intensidad = intensitySelect.options[intensitySelect.selectedIndex].text.toLowerCase();
      simAlertTitle.textContent = emergencyData[tipo].title;
      simAlertDesc.textContent = emergencyData[tipo].desc;
      simWaveCaption.textContent = `${emergencyData[tipo].pattern} · Intensidad ${intensidad}`;
    }

    emergencySelect.addEventListener('change', () => {
      actualizarSimulacion();
      simStateSafe.classList.add('is-hidden');
      simStateAlert.classList.remove('is-hidden');
    });

    intensitySelect.addEventListener('change', actualizarSimulacion);

    // 5. Repetir simulación
    btnRepetirSim.addEventListener('click', () => {
      actualizarSimulacion();
      simStateSafe.classList.add('is-hidden');
      simStateAlert.classList.remove('is-hidden');
    });

    // 6. Pestañas Personal / Familiar / Institución
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        simProfileTag.textContent = `SIMULADOR · ${tab.dataset.profile}`;
      });
    });
  }

  // ===== confirmacion.html: RESUMEN DE REGISTRO =====
  if (document.getElementById("confirm-summary")) {
    const params = new URLSearchParams(window.location.search);
    const nombre = params.get('nombre');
    const correo = params.get('correo');

    if (nombre || correo) {
      const summaryBox = document.getElementById('confirm-summary');
      const userNameSpan = document.getElementById('user-name');
      const userEmailSpan = document.getElementById('user-email');

      userNameSpan.textContent = nombre || 'No especificado';
      userEmailSpan.textContent = correo || 'No especificado';
      summaryBox.classList.remove('is-hidden');
    }
  }

});
