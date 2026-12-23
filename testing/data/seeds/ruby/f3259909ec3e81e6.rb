  class C
    def initialize(a)
    end
  end

  def foo(...)
    C.new(...)
    :ok
  end

  foo(*["bar"])
  foo("baz")
