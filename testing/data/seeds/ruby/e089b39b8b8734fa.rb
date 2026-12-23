  class A; def foo; yield("o"); end; end
  class B < A; def foo(...); super { |x| yield(x + "k") }; end; end
  B.new.foo { |x| x }
