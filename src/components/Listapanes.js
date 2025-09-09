import React from "react";
import { FaTrash } from "react-icons/fa";

/**
 * Componente ListaLibros
 * ----------------------
 * Muestra la lista de libros almacenados en la aplicación.
 * - Cada libro se presenta dentro de una tarjeta (card).
 * - Incluye un botón para eliminar libros.
 * - Si la lista está vacía, se muestra un mensaje informativo.
 */
export default function ListaLibros({ libros, onEliminar }) {
  return (
    <div className="lista">
      <h2>📚 Lista de productos</h2>

      {/* Mostrar mensaje si no hay libros */}
      {libros.length === 0 ? (
        <p>No hay productos registrados</p>
      ) : (
        libros.map((libro, index) => (
          <div key={index} className="card">
            {/* Título y detalles del libro */}
            <h3>{libro.titulo}</h3>
            <p><b>Autor:</b> {producto.autor}</p>
            <p><b>Año:</b> {producto.año}</p>

            {/* Botón para eliminar el libro */}
            <button onClick={() => onEliminar(index)}>
              <FaTrash /> Eliminar
            </button>
          </div>
        ))
      )}
    </div>
  );
}
