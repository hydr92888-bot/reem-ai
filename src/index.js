export default {
  async fetch() {
    return new Response("مرحبا! أنا ريم 🌸 كيفك؟", {
      headers: {
        "content-type": "text/plain; charset=UTF-8"
      }
    });
  }
};
