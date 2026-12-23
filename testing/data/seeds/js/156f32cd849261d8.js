const re = /(?<a>.)/;
// Force slow-path.
re.prototype = new Proxy(RegExp.prototype, {});
assertEquals('','a'.replace(re, '$<0>'));
