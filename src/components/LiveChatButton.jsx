function LiveChatButton() {
  const handleChat = () => {
    alert("Live Chat coming soon! Contact us at shopshare@gmail.com");
  };

  return (
    <button
      onClick={handleChat}
      className="fixed bottom-24 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition z-50"
      title="Live Chat Support"
    >
      🗨️
    </button>
  );
}

export default LiveChatButton;