const v3 = {
  p() {
    try {
      this.p();
    } catch (e) {}
    delete this.g;
    this.g = this;
  },
};
v3.p();
v3.p();
