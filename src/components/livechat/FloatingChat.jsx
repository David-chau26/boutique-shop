import { useEffect, useRef, useState } from "react";
import classes from "./FloatingChat.module.css";

const initialMessages = [
  {
    id: 1,
    sender: "admin",
    text: "Chào bạn!",
  },
  {
    id: 2,
    sender: "admin",
    text: "Bạn có thể vào mục Shop để xem các sản phẩm.",
  },
];

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const messagesEndRef = useRef(null);

  // Tự động cuộn xuống tin nhắn mới nhất
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isOpen]);

  // Mở / đóng cửa sổ chat
  const toggleChat = () => {
    setIsOpen((previousState) => !previousState);
  };

  // Gửi tin nhắn
  const handleSendMessage = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const newMessage = {
      id: Date.now(),
      sender: "user",
      text: trimmedMessage,
    };

    setMessages((previousMessages) => [...previousMessages, newMessage]);

    setMessage("");

    // Mô phỏng phản hồi tự động từ Admin
    setTimeout(() => {
      const adminReply = {
        id: Date.now() + 1,
        sender: "admin",
        text: getAutoReply(trimmedMessage),
      };

      setMessages((previousMessages) => [...previousMessages, adminReply]);
    }, 1000);
  };

  // Các câu trả lời mẫu
  const getAutoReply = (text) => {
    const lowerText = text.toLowerCase();

    if (
      lowerText.includes("iphone") ||
      lowerText.includes("điện thoại") ||
      lowerText.includes("điện thoại")
    ) {
      return "Bạn có thể vào mục Shop và chọn iPhone để xem các sản phẩm.";
    }

    if (lowerText.includes("giá") || lowerText.includes("price")) {
      return "Bạn vui lòng vào trang chi tiết sản phẩm để xem giá.";
    }

    if (lowerText.includes("đơn hàng") || lowerText.includes("order")) {
      return "Bạn vui lòng cung cấp mã đơn hàng để được hỗ trợ.";
    }

    if (lowerText.includes("giao hàng") || lowerText.includes("ship")) {
      return "Shop sẽ hỗ trợ bạn kiểm tra thông tin giao hàng.";
    }

    return "Cảm ơn bạn đã liên hệ! Bộ phận chăm sóc khách hàng sẽ hỗ trợ bạn sớm nhất.";
  };

  return (
    <>
      {/* NÚT CHAT NỔI */}
      <button
        type="button"
        className={classes.chatToggle}
        onClick={toggleChat}
        aria-label={isOpen ? "Đóng cửa sổ chat" : "Mở cửa sổ chat"}
      >
        {isOpen ? (
          <span className={classes.closeIcon}>×</span>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            {/* Nền biểu tượng Messenger */}
            <path
              d="M16 2C8.27 2 2 7.83 2 15.03c0 4.1 2.03 7.76 5.2 10.14V30l4.75-2.61c1.29.36 2.65.55 4.05.55 7.73 0 14-5.83 14-13.03S23.73 2 16 2Z"
              fill="white"
            />

            {/* Tia sét */}
            <path
              d="M6.5 18.5 14 10.5l5.2 4.1 6.3-4.1-7.5 8-5.2-4.1-6.3 4.1Z"
              fill="#0084FF"
            />
          </svg>
        )}
      </button>

      {/* CỬA SỔ CHAT */}
      {isOpen && (
        <div className={classes.chatWindow}>
          {/* HEADER */}
          <div className={classes.chatHeader}>
            <h3>Customer Support</h3>

            <span className={classes.chatStatus}>Let's Chat App</span>
          </div>

          {/* NỘI DUNG TIN NHẮN */}
          <div className={classes.chatBody}>
            {messages.map((item) => (
              <div
                key={item.id}
                className={
                  item.sender === "user"
                    ? classes.userMessageRow
                    : classes.adminMessageRow
                }
              >
                {/* Avatar Admin */}
                {item.sender === "admin" && (
                  <div className={classes.adminAvatar}>👨‍💼</div>
                )}

                {/* Nội dung */}
                <div
                  className={
                    item.sender === "user"
                      ? classes.userMessage
                      : classes.adminMessage
                  }
                >
                  {item.text}
                </div>
              </div>
            ))}

            <div ref={messagesEndRef} />
          </div>

          {/* FORM GỬI TIN NHẮN */}
          <form className={classes.chatFooter} onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Enter Message!"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              aria-label="Nhập tin nhắn"
            />

            <button
              type="submit"
              disabled={!message.trim()}
              aria-label="Gửi tin nhắn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default FloatingChat;
