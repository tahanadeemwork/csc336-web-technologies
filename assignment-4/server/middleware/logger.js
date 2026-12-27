// Custom middleware 1: prints one line for every API request,
// for example:  GET /api/products 200 4ms

function logger(req, res, next) {
  const start = Date.now();

  // "finish" fires when the response has been sent, so the status code is known
  res.on("finish", function () {
    console.log(req.method + " " + req.originalUrl + " " + res.statusCode + " " + (Date.now() - start) + "ms");
  });

  next(); // pass the request on to the next middleware or route
}

module.exports = logger;
