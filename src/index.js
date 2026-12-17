export default {
  async fetch() {
    const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ريم 🌸</title>
<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg,#ffe4ef,#e8e0ff);
  min-height: 100vh;
  display: grid;
  place-items: center;
}
.app {
  background: white;
  width: 88%;
  max-width: 420px;
  padding: 24px;
  border-radius: 25px;
  text-align: center;
  box-shadow: 0 8px 30px #0002;
}
h1 { color: #d45b91; }
#messages {
  height: 280px;
  overflow-y: auto;
  text-align: right;
  padding: 10px;
  background: #fff5fa;
  border-radius: 15px;
}
.msg {
  padding: 10px;
  margin: 8px 0;
  border-radius: 12px;
  background: #f7e5ef;
}
input {
  width: 65%;
  padding: 12px;
  border: 1px solid #e5b5cc;
  border-radius: 12px;
  margin-top: 12px;
}
button {
  padding: 12px;
  border: 0;
  border-radius: 12px;
  background: #d45b91;
  color: white;
}
</style>
</head>
<body>
<div class="app">
<h1>ريم 🌸</h1>
<p>أهلين! أنا ريم، احكيلي شو ببالك 💗</p>
<div id="messages">
<div class="msg">مرحبا! أنا ريم، نورتني 😊</div>
</div>
<input id="message" placeholder="اكتب رسالتك...">
<button onclick="send()">إرسال</button>
</div>
<script>
function send() {
 const input = document.getElementById('message');
 const messages = document.getElementById('messages');
 const value = input.value.trim();
 if (!value) return;
 const user = document.createElement('div');
 user.className = 'msg';
 user.textContent = 'أنت: ' + value;
 messages.appendChild(user);
 const reply = document.createElement('div');
 reply.className = 'msg';
 reply.textContent = 'ريم: أهلين فيك! خبرني أكتر 😊';
 messages.appendChild(reply);
 input.value = '';
 messages.scrollTop = messages.scrollHeight;
}
</script>
</body>
</html>`;
    return new Response(html, {
      headers: { "content-type": "text/html; charset=UTF-8" }
    });
  }
};
