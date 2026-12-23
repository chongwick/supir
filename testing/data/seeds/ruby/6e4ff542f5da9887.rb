  RubyVM::InstructionSequence.compile_option = { tailcall_optimization: true }
  eval <<~'RUBY'
    class Foo; def foo(x) = x; end
    X = 1
    def check(o) = o.foo(X)
  RUBY
  5.times { check(Foo.new) }
  class Foo; def foo(x) = x + 1; end
  check(Foo.new)
