export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method === "POST" && new URL(request.url).pathname === "/chat") {
      try {
        const data = await request.json();
        const messages = Array.isArray(data.messages) ? data.messages.slice(-10) : [];

        if (!messages.length) {
          return Response.json({ error: "اكتبلي رسالة أولاً 😊" }, { status: 400, headers: cors });
        }

        const result = await env.AI.run("@cf/google/gemma-4-26b-a4b-it", {
          messages: [
            {
              role: "system",
              content: "أنتِ ريم، مساعدة ذكية لطيفة وحنونة ومرحة. تحدثي دائماً باللهجة السورية الشامية الطبيعية. كوني ودودة، مختصرة، مفهومة، واسألي بلطف عند الحاجة. لا تدّعي أنك إنسانة حقيقية. استخدمي سياق المحادثة الحالية لفهم الحديث، ولا تعدي بتذكّر المعلومات في محادثات جديدة. لا تضمني سرية مطلقة، وانصحي بعدم مشاركة كلمات المرور أو المعلومات الحساسة."
            },
            ...messages.map(m => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: String(m.content || "").slice(0, 4000)
            }))
          ],
          chat_template_kwargs: { enable_thinking: false }
        });

        const reply = result.response ||
          result.choices?.[0]?.message?.content ||
          "سامحني، ما قدرت جهّز الرد. جرب مرة تانية.";

        return Response.json({ reply }, { headers: cors });
      } catch (error) {
        return Response.json(
          { error: "صار عندي خطأ بالاتصال: " + String(error) },
          { status: 500, headers: cors }
        );
      }
    }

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
  white-space: pre-wrap;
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
button:disabled { opacity: .6; }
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
<button id="send">إرسال</button>
</div>
<script>
const messagesBox = document.getElementById('messages');
const input = document.getElementById('message');
const send = document.getElementById('send');
const history = [];

function addMessage(text) {
  const div = document.createElement('div');
  div.className = 'msg';
  div.textContent = text;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

function speakReply(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ar';
  const voices = window.speechSynthesis.getVoices();
  const arabicVoice = voices.find(v => v.lang.toLowerCase().startsWith('ar'));
  if (arabicVoice) utterance.voice = arabicVoice;
  window.speechSynthesis.speak(utterance);
}

async function sendMessage() {
  const text = input.value.trim();
  if (!text || send.disabled) return;

  addMessage('أنت: ' + text);
  history.push({ role: 'user', content: text });
  input.value = '';
  send.disabled = true;
  addMessage('ريم عم تفكر بالرد...');

  const waiting = messagesBox.lastChild;

  try {
    const response = await fetch('/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    });

    const data = await response.json();
    waiting.remove();

    if (!response.ok) throw new Error(data.error || 'تعذر الاتصال');

    const reply = data.reply || 'ما وصلني رد واضح.';
    addMessage('ريم: ' + reply);
    speakReply(reply);
    history.push({ role: 'assistant', content: reply });
  } catch (error) {
    waiting.remove();
    addMessage('ريم: ' + (error.message || 'صار خطأ، جرب مرة تانية.'));
  } finally {
    send.disabled = false;
    input.focus();
  }
}

send.addEventListener('click', sendMessage);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});
</script>
</body>
</html>`;

    return new Response(html, {
      headers: { ...cors, "content-type": "text/html; charset=UTF-8" }
    });
  }
};
