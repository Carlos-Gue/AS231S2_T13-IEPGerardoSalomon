// Fechas cívicas de Perú — datos estáticos (sin backend)
// Formato de clave: "DD-MM"
const FECHAS_CIVICAS = {
  "1-1":   { celebracion: "Año Nuevo", descripcion: "Se celebra el inicio del nuevo año." },
  "6-1":   { celebracion: "Bajada de Reyes", descripcion: "Festividad de los Reyes Magos." },
  "1-2":   { celebracion: "Día de la Candelaria", descripcion: "Festividad religiosa peruana." },
  "14-2":  { celebracion: "Día de San Valentín", descripcion: "Día del amor y la amistad." },
  "22-3":  { celebracion: "Día Mundial del Agua", descripcion: "Se conmemora la importancia del agua para la vida." },
  "7-4":   { celebracion: "Día Mundial de la Salud", descripcion: "Promovido por la Organización Mundial de la Salud." },
  "22-4":  { celebracion: "Día de la Tierra", descripcion: "Se conmemora la protección del medio ambiente." },
  "1-5":   { celebracion: "Día del Trabajo", descripcion: "Se conmemora la lucha de los trabajadores por sus derechos." },
  "2-5":   { celebracion: "Combate del 2 de Mayo", descripcion: "Batalla naval que reafirmó la independencia del Perú ante España." },
  "10-5":  { celebracion: "Día de la Madre", descripcion: "Se celebra a todas las madres del mundo." },
  "17-5":  { celebracion: "Día de la Telecomunicaciones", descripcion: "Día Mundial de la Telecomunicación e Información." },
  "5-6":   { celebracion: "Día del Medio Ambiente", descripcion: "Jornada para reflexionar sobre el cuidado ambiental." },
  "16-6":  { celebracion: "Día del Padre", descripcion: "Se celebra a todos los padres." },
  "24-6":  { celebracion: "Día del Campesino", descripcion: "Se rinde homenaje a los agricultores del Perú." },
  "29-6":  { celebracion: "San Pedro y San Pablo", descripcion: "Festividad religiosa y feriado nacional." },
  "6-7":   { celebracion: "Día del Maestro", descripcion: "Se homenajea a todos los docentes del país." },
  "28-7":  { celebracion: "Día de la Independencia del Perú", descripcion: "Se conmemora la proclamación de la independencia en 1821." },
  "29-7":  { celebracion: "Día de las Fuerzas Armadas", descripcion: "Homenaje a las Fuerzas Armadas del Perú." },
  "30-7":  { celebracion: "Día de la Armada del Perú", descripcion: "Se conmemora la Armada Nacional." },
  "6-8":   { celebracion: "Batalla de Junín", descripcion: "Victoria patriota en la guerra de independencia (1824)." },
  "30-8":  { celebracion: "Santa Rosa de Lima", descripcion: "Patrona de Lima y de las Américas." },
  "8-10":  { celebracion: "Combate de Angamos", descripcion: "Se conmemora la batalla en la que Miguel Grau dio su vida." },
  "31-10": { celebracion: "Día de la Canción Criolla", descripcion: "Se celebra la música criolla peruana." },
  "1-11":  { celebracion: "Día de Todos los Santos", descripcion: "Festividad religiosa en honor a todos los santos." },
  "10-11": { celebracion: "Aniversario Institución Educativa", descripcion: "Fundación del Colegio Gerardo Salomón Mejía Saco (1966)." },
  "17-11": { celebracion: "Aniversario Institucional", descripcion: "Día oficial de fundación del I.E.P. Gerardo Salomón Mejía Saco." },
  "8-12":  { celebracion: "Inmaculada Concepción", descripcion: "Patrona Institucional del I.E.P. Gerardo Salomón Mejía Saco." },
  "25-12": { celebracion: "Navidad", descripcion: "Se celebra el nacimiento de Jesucristo." },
};

(function () {
  const hoy = new Date();
  const dia = hoy.getDate();
  const mes = hoy.getMonth() + 1;
  const clave = dia + "-" + mes;

  // Formato legible de la fecha
  const diasSemana = ["Domingo","Lunes","Martes","Miércoles","Jueves","Viernes","Sábado"];
  const mesesNombre = ["enero","febrero","marzo","abril","mayo","junio",
                       "julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const fechaTexto = diasSemana[hoy.getDay()] + " " + dia + " de " + mesesNombre[hoy.getMonth()] + " de " + hoy.getFullYear();

  const contenedor = document.getElementById("Datos_Tiempo");
  if (!contenedor) return;

  const dato = FECHAS_CIVICAS[clave];
  if (dato) {
    contenedor.innerHTML =
      "<h3>Hoy: " + fechaTexto + "</h3>" +
      "<p><strong>" + dato.celebracion + "</strong></p>" +
      "<p>" + dato.descripcion + "</p>";
  } else {
    contenedor.innerHTML =
      "<h3>Hoy: " + fechaTexto + "</h3>" +
      "<p>No hay una fecha cívica especial hoy.</p>";
  }
})();
