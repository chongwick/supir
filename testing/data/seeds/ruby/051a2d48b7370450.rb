  class Foo; def self.foo(x, y); x + y; end; end
  class Bar < Foo; def self.foo(...); super("o", ...); end; end
  Bar.foo('k')
