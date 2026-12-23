  class Base
    def foo(a:, b:, c:) = a
  end

  class Sub < Base
    def foo(a:, b:, c:) = super(a: a, b: b, c: c)
  end

  4.times.map do
    Ractor.new do
      obj = Sub.new
      100_000.times { obj.foo(a: 1, b: 2, c: 3) }
    end
  end.each(&:join)

  :ok
