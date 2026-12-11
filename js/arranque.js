/* Carga perezosa: three.js y la oficina 3D solo se descargan cuando la oficina está cerca de la pantalla. */
const ob = document.getElementById("ob");
if (ob) {
  let cargado = false;
  const cargar = () => {
    if (cargado) return; cargado = true;
    import("./oficina3d.js?v=7").catch(() => {
      const c = document.getElementById("ob-cargando");
      if (c) c.textContent = "La escena 3D no ha podido cargar en este navegador.";
    });
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); cargar(); } }, { rootMargin: "500px 0px" });
    io.observe(ob);
  } else cargar();
}
