// AlertaVibra. — JavaScript principal
// Un solo archivo para todas las páginas: cada bloque se ejecuta solo si sus elementos existen.

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);

  // ===== ACCESIBILIDAD: ventanas modales (foco, Esc, trampa de Tab) =====
  const focusableSel =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  let lastOpener = null;

  function openModal(modal, opener, focusTarget) {
    lastOpener = opener || document.activeElement;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
    const target = focusTarget || modal.querySelector(focusableSel);
    if (target) target.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('is-open');
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.classList.remove('modal-open');
    }
    if (lastOpener && typeof lastOpener.focus === 'function') lastOpener.focus();
    lastOpener = null;
  }

  document.addEventListener('keydown', (e) => {
    const modal = document.querySelector('.modal-backdrop.is-open');
    if (!modal) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(modal);
      return;
    }

    if (e.key === 'Tab') {
      const items = Array.from(modal.querySelectorAll(focusableSel)).filter(
        (el) => el.offsetParent !== null
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  // ===== index.html: ventana de inscripción =====
  const modalInscripcion = $('modal-inscripcion');
  if (modalInscripcion) {
    document.querySelectorAll('a[href="#modal-inscripcion"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openModal(modalInscripcion, link, $('nombre'));
      });
    });
    modalInscripcion.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        closeModal(modalInscripcion);
      });
    });
  }

  // ===== index.html: INTERACTIVIDAD DEL SIMULADOR =====
  if ($('sim-preview-card')) {
    const nightModeCheckbox = $('night-mode');
    const simPreviewCard = $('sim-preview-card');
    const simStateAlert = $('sim-state-alert');
    const simStateSafe = $('sim-state-safe');
    const btnEstoyASalvo = $('btn-estoy-a-salvo');
    const btnNecesitoAyuda = $('btn-necesito-ayuda');
    const btnRepetirSim = $('btn-repetir-sim');
    const modalAyuda = $('modal-ayuda');
    const closeModalAyuda = $('close-modal-ayuda');
    const btnCerrarAyuda = $('btn-cerrar-ayuda');
    const emergencySelect = $('emergency-type');
    const intensitySelect = $('intensity');
    const simAlertTitle = $('sim-alert-title');
    const simAlertDesc = $('sim-alert-desc');
    const simWaveCaption = $('sim-wave-caption');
    const simProfileTag = $('sim-profile-tag');
    const simStatus = $('sim-status');
    const tabs = Array.from(document.querySelectorAll('.sim-tabs .tab'));

    // Aviso para lectores de pantalla
    function anunciar(texto) {
      simStatus.textContent = '';
      window.setTimeout(() => {
        simStatus.textContent = texto;
      }, 50);
    }

    // 1. Modo nocturno en el simulador
    nightModeCheckbox.addEventListener('change', () => {
      simPreviewCard.classList.toggle('night-active', nightModeCheckbox.checked);
      anunciar(nightModeCheckbox.checked ? 'Modo nocturno activado' : 'Modo nocturno desactivado');
    });

    // 2. Confirmación "Estoy a salvo" (muestra check grande)
    btnEstoyASalvo.addEventListener('click', () => {
      simStateAlert.classList.add('is-hidden');
      simStateSafe.classList.remove('is-hidden');
      const titulo = simStateSafe.querySelector('h3');
      if (titulo) {
        titulo.setAttribute('tabindex', '-1');
        titulo.focus();
      }
      anunciar('Estado registrado: estoy a salvo');
    });

    // 3. Ventana "Necesito ayuda"
    btnNecesitoAyuda.addEventListener('click', () => {
      openModal(modalAyuda, btnNecesitoAyuda, btnCerrarAyuda);
    });
    closeModalAyuda.addEventListener('click', () => closeModal(modalAyuda));
    btnCerrarAyuda.addEventListener('click', () => closeModal(modalAyuda));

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
      anunciar(`${emergencyData[tipo].title}. ${emergencyData[tipo].desc} ${simWaveCaption.textContent}`);
    }

    function mostrarAlerta() {
      simStateSafe.classList.add('is-hidden');
      simStateAlert.classList.remove('is-hidden');
    }

    emergencySelect.addEventListener('change', () => {
      actualizarSimulacion();
      mostrarAlerta();
    });

    intensitySelect.addEventListener('change', actualizarSimulacion);

    // 5. Repetir simulación
    btnRepetirSim.addEventListener('click', () => {
      actualizarSimulacion();
      mostrarAlerta();
    });

    // 6. Pestañas Personal / Familiar / Institución (con teclado)
    function activarTab(tab, moverFoco) {
      tabs.forEach((t) => {
        const activa = t === tab;
        t.classList.toggle('active', activa);
        t.setAttribute('aria-selected', activa ? 'true' : 'false');
        t.setAttribute('tabindex', activa ? '0' : '-1');
      });
      simPreviewCard.setAttribute('aria-labelledby', tab.id);
      simProfileTag.textContent = `SIMULADOR · ${tab.dataset.profile}`;
      if (moverFoco) tab.focus();
      anunciar(`Vista ${tab.textContent}`);
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activarTab(tab, false));
      tab.addEventListener('keydown', (e) => {
        let destino = null;
        if (e.key === 'ArrowRight') destino = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') destino = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') destino = tabs[0];
        if (e.key === 'End') destino = tabs[tabs.length - 1];
        if (destino) {
          e.preventDefault();
          activarTab(destino, true);
        }
      });
    });
  }

  // ===== index.html: CALCULADORA DE COBERTURA =====
  const inputPersonas = $('personas');
  const inputZonas = $('zonas');
  const resultado = $('calc-resultado');
  if (inputPersonas && inputZonas && resultado) {
    const calcular = () => {
      const personas = parseInt(inputPersonas.value, 10);
      const zonas = parseInt(inputZonas.value, 10);
      resultado.textContent =
        personas > 0 && zonas > 0 ? String(Math.round(personas / zonas)) : '—';
    };
    inputPersonas.addEventListener('input', calcular);
    inputZonas.addEventListener('input', calcular);
    calcular();
  }

  // ===== confirmacion.html: RESUMEN DE REGISTRO =====
  if ($('confirm-summary')) {
    const params = new URLSearchParams(window.location.search);
    const nombre = params.get('nombre');
    const correo = params.get('correo');

    if (nombre || correo) {
      $('user-name').textContent = nombre || 'No especificado';
      $('user-email').textContent = correo || 'No especificado';
      $('confirm-summary').classList.remove('is-hidden');
    }

    // Lleva el foco al título para que lectores de pantalla anuncien el resultado
    const titulo = document.querySelector('main h1');
    if (titulo) {
      titulo.setAttribute('tabindex', '-1');
      titulo.focus({ preventScroll: true });
    }
  }
});
