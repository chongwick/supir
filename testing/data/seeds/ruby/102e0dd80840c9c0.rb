  class C0
    def foo
      block_given?
    end
  end

  class C1 < C0
    def foo
      super()
    end
  end

  C1.new.foo{}
