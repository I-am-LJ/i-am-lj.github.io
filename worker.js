export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/http403") {
      return new Response(null, {
        status: 403,
        statusText: "Forbidden"
      });
    }

    return fetch(request);
  }
};
