"use strict";
let lift = f => (x, k) => k (f (x));
lift(isNaN);
