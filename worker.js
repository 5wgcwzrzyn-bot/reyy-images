export default {
  async fetch(request) {
    const image = await fetch(
      "https://raw.githubusercontent.com/5wgcwzrzyn-bot/reyy-images/refs/heads/main/97D8FBE3-7AC0-46C4-A70A-2D1D34718F58.png"
    );

    return new Response(image.body, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=3600"
      }
    });
  }
};
// redeploy
