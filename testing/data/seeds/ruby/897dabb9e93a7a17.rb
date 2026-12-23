  class C
    def foo(b:)
      b
    end
  end

  def foo(...)
    C.new.send(...)
  end

  foo(:foo, b: :ok)
  foo(*["foo"], b: :ok)
