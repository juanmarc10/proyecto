import React, { useState } from "react";
import { toast } from "react-toastify";
import { FaBook } from "react-icons/fa";

/**
 * Componente FormularioLibro
 * --------------------------
 * Este componente permite al usuario agregar un nuevo libro.
 * - Valida que los campos no estén vacíos.
 * - Muestra mensajes de error y éxito usando react-toastify.
 * - Envía el nuevo libro al componente padre (App) mediante props.
 */
export default function FormularioLibro({ Panaderia }) {
  // Estado para cada campo del formulario
  const [Costo, setTitulo] = useState("");
  const [tipodespan, setAutor] = useState("");
  const [tiempopreparacion, setAño] = useState("");

  /**
   * Función que se ejecuta al enviar el formulario
   * - Previene el comportamiento por defecto del form.
   * - Valida que todos los campos tengan datos.
   * - Llama a la función pasada por props para agregar el libro.
   * - Muestra mensajes visuales al usuario.
   */
  const enviarPedido = (e) => {
    e.preventDefault();

    // Validación simple de campos
    if (!Costo || !tiposdepan || !tiempopreparacion) {
      toast.error("Todos los campos son obligatorios 📌");
      return;
    }

    // Crear objeto libro con los datos del formulario
    const nuevoPedido = {
      Costo,
      tiposdepan,
      tiempopreparacion,
    };

    // Llamar a la función del padre para agregar el libro
    onLibroAgregado(nuevoPedido);

    // Limpiar los campos del formulario
    setCosto("");
    settiposdepan("");
    settiempopreparacion("");

    // Notificación de éxito
    toast.success("Libro agregado con éxito ✅");
  };

  return (
    <form onSubmit={enviarpedido} className="formulario">
      <h2><FaBook /> Agregar productos</h2>

      {/* Campo para el título del libro */}
      <input
        type="text"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setCosto(e.target.value)}
      />

      {/* Campo para el autor del libro */}
      <input
        type="text"
        placeholder="Autor"
        value={autor}
        onChange={(e) => settiposdepan(e.target.value)}
      />

      {/* Campo para el año de publicación */}
      <input
        type="number"
        placeholder="Año"
        value={año}
        onChange={(e) => settiempopreparacion(e.target.value)}
      />

      {/* Botón de envío */}
      <button type="submit">Guardar</button>
    </form>
  );
}
