var iterator = [].entries().__proto__.__proto__[Symbol.iterator];
print(1/iterator(-1E-300));
