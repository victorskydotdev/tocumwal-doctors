const ovarianEventBtns = document.querySelectorAll(".ovarian-btn");

// const

const sendOvarianEvent = () => {
  // ovarianEventBtns.forEach((btn) => {
  document.addEventListener("click", async (e) => {
    // e.preventDefault();
    if (e.target.closest(".ovarian-btn")) {
      const eventLink = "/.netlify/functions/ovarian-facebook-event";

      try {
        const response = await fetch(eventLink, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            event_name: "buttonClick",
            event_source_url: window.location.href,
            action_source: "website",
            user_data: {
              client_user_agent: navigator.userAgent,
            },
          }),
        });
        // .then((res) => res.json)
        // .then((data) => console.log(data));

        const data = await response.json();
        console.log("Data from Netlify serverless functions:", data);
      } catch (error) {
        console.error("Error:", error);
      }
    }
  });
  // });
};

export { sendOvarianEvent };

// 30 emili akiola street yaba
