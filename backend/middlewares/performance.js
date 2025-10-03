let counter = 0;

const performance = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);

  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", JSON.stringify(req.body, null, 2));
  }

  console.log("--------------------------------");
  console.log("Request IP:", req.ip);
  console.log("Request Time:", new Date().toISOString());

  counter += 1;
  req.counter = counter;

  console.log("Headers:", req.headers);

  next();
};

export default performance;
