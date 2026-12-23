  class Foo; def self.foo(x, y); x + y; end; end
  class Bar < Foo; def self.y(&b); b; end; def self.foo(...); y { super("o", ...) }; end; end
  Bar.foo('k').call
