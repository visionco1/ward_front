import i18next from "i18next";

export const popupWindowInNewTab = () => {
  const popup = window.open("", "_blank", "width=600,height=600");

  if (!popup) alert(i18next.t("allow pop-ups"));

  // start loadin in popup
  popup?.document.write(`
    <html>
        <head>
            <title>${i18next.t("directing payment")}</title>
            <style>
                body {
                    font-family: sans-serif;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    height: 100vh;
                    margin: 0;
                    background: #f9f9f9;
                    font-size:24px;
                }
                .loader {
                    text-align: center;
                }
                .spinner {
                    border: 4px solid #f3f3f3;
                    border-top: 4px solid #333;
                    border-radius: 50%;
                    width: 40px;
                    height: 40px;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 10px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            </style>
        </head>
        <body>
            <div class="loader">
            <div class="spinner"></div>
            <p>${i18next.t("directing payment")}</p>
            </div>
        </body>
    </html>`);

  return popup;
};
