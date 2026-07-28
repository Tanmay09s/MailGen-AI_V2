/**
 * Strips keys that could be used for Mongo operator injection
 * (e.g. "$gt", "a.b") from req.body, req.params, and req.query.
 *
 * Express 5 makes req.query a getter with no setter, so packages like
 * express-mongo-sanitize that do `req.query = cleaned` throw
 * "Cannot set property query of #<IncomingMessage> which has only a getter".
 * This sanitizes the existing object's own keys in place instead of
 * replacing the object, which works on both Express 4 and 5.
 */

const isPlainObject = (val) =>
  Object.prototype.toString.call(val) === "[object Object]";

const sanitizeInPlace = (obj) => {
  if (!obj || typeof obj !== "object") return obj;

  for (const key of Object.keys(obj)) {
    if (key.startsWith("$") || key.includes(".")) {
      delete obj[key];
      continue;
    }
    const value = obj[key];
    if (isPlainObject(value)) {
      sanitizeInPlace(value);
    } else if (Array.isArray(value)) {
      value.forEach((item) => isPlainObject(item) && sanitizeInPlace(item));
    }
  }
  return obj;
};

const sanitizeInput = (req, res, next) => {
  if (req.body) sanitizeInPlace(req.body);
  if (req.params) sanitizeInPlace(req.params);

  if (req.query) {
    // Express 5's req.query is a live getter recomputed from req.url on
    // every access — mutating the object it returns doesn't persist.
    // Shadow it with an own property on this request instance instead.
    const cleaned = sanitizeInPlace({ ...req.query });
    Object.defineProperty(req, "query", {
      value: cleaned,
      writable: true,
      configurable: true,
      enumerable: true,
    });
  }

  next();
};

module.exports = sanitizeInput;
