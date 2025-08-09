import { time } from "console";
import { io } from "https://cdn.socket.io/4.8.1/socket.io.min.js";
const socket = io("ws://localhost:4000");
// Generate ra userID
const id = Math.random().toString(36).substring(4)
// Lấy thông tin room và username trên url
const params = new URLSearchParams(location.search);
const room = params.get("room");
const username = params.get("username");
// Gửi event join-room tới server, kèm userId, room, username
socket.emit("join-room", id, room, username);
// Lắng nghe event từ server trả về khi 1 user join-room
socket.on("new-joiner", (username, room) => {
  document.getElementById("message-list").innerHTML += `
    <div class="message-item">
      <div class="message__row1">
        <p class="message__name">Admin</p>
        <p class="message__date">${time}</p>
      </div>
      <div class="message__row2">
        <p class="message__content">Chào mừng ${username} đến với phòng ${room}</p>
      </div>
    </div>
  `;
});
socket.on("update-room", (users) => {
  if (!users || !users.length) {
    document.getElementById("userList").innerHTML = "";
  }
  const html = users.reduce((result, {username}) => {
    return result + `<li class="app__item-user">${username}</li>`;
  }, "");
  document.getElementById("userList").innerHTML = html;
});