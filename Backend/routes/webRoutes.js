// ito ang file na naglalaman ng mga routes para sa web application,
//  dito natin ilalagay yung mga routes na magre-render ng mga HTML pages sa frontend

const path = require("path");

// nag create ako dito ng variable na frontendPath para ma access natin yung mga files sa frontend/pages folder
const frontendPath = path.join(__dirname, "../../Frontend/pages");

const webRoutes = {
  "GET /": path.join(frontendPath, "index.html"),


};

//para magamit natin ang webRoutes sa ibang files, we need to export it
module.exports = webRoutes;