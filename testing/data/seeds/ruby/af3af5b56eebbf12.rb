  class A; def self.foo(...); new(...); end; attr_reader :b; def initialize(a, b:"ng"); @a = a; @b = b; end end
  A.foo(1).b
  A.foo(1, b: "ok").b
