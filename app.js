function generarID() {
  return "DEV-" + Date.now().toString(36).toUpperCase();
}

document.getElementById("orderForm").addEventListener("submit", e => {
  e.preventDefault();

  const pedido = {
    id: generarID(),
    username: document.getElementById("username").value,
    gmail: document.getElementById("gmail").value,
    producto: document.getElementById("producto").value,
    pago: document.getElementById("pago").value,
    fecha: new Date().toLocaleString()
  };

  fetch("https://discord.com/api/webhooks/1460006798990770290/InOt2FRkbC-cTVjcfDEToPMLPBCx4myhof6gfk4AyIO_r_rzgy-MkHIZ3TjfgrrvVJGu", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content:
`🧾 **Nuevo Pedido - DevCore Studio**

🆔 ID: ${pedido.id}
👤 Usuario: ${pedido.username}
📧 Gmail: ${pedido.gmail}
📦 Producto: ${pedido.producto}
💳 Pago: ${pedido.pago}
📅 Fecha: ${pedido.fecha}`

    })
  });

  alert("Pedido creado. Guarda tu ID:\n" + pedido.id);
});
// Asegúrate de inicializar EmailJS antes de usarlo
emailjs.init("TwNabsgxvZcHDTGZ-"); // <- Pon aquí tu User ID de EmailJS

// Enviar correo cuando se genere el pedido
emailjs.send(
    "service_dtrwo8o",   // <- Tu Service ID de EmailJS
    "template_28ix4dx",  // <- Tu Template ID de EmailJS
    {
        username: pedido.username, // Discord username
        order_id: pedido.id,       // ID generado
        producto: pedido.producto, // Producto seleccionado
        pago: pedido.pago,         // Método de pago
        to_email: pedido.gmail     // Correo del usuario (destinatario)
    }
)
.then(() => {
    console.log("Correo enviado correctamente!");
})
.catch((err) => {
    console.error("Error al enviar correo:", err);
});

