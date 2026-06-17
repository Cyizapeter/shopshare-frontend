function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/250726682735"
      target="_blank"
      rel="noopener noreferrer"
      className="
        fixed
        bottom-5
        right-5
        bg-green-500
        hover:bg-green-600
        text-white
        w-16
        h-16
        rounded-full
        flex
        items-center
        justify-center
        text-3xl
        shadow-xl
        z-50
      "
      title="Chat with us on WhatsApp"
    >
      💬
    </a>
  );
}

export default WhatsAppButton;