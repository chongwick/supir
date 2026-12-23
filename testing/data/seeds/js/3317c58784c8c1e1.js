class Base {
}
let Class = class extends Base {
  constructor() {
      super();
  }
};
for (let i = 0; i < 10; i++) {
    Class = class extends Class {
      constructor() {
        try {
          super();
          super();
        } catch (e) {}
      }
    };
}
let instance = new Class();
