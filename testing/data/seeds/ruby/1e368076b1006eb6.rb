  class Foo; def self.foo(x); x; end; end
  class Bar < Foo; def self.foo(...); super(...); end; end
  Bar.foo('ok')
