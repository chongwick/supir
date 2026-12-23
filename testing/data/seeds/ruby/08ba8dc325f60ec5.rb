  class A
    private
    def foo = "ng"
  end

  class B
    def initialize(o)
      @o = o
    end

    def foo(...) = @o.foo(...)
    def internal_foo = foo
  end

  b = B.new(A.new)

  begin
    b.internal_foo
  rescue NoMethodError
    "ok"
  end
