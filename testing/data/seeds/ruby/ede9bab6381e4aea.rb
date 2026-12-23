  class C
    def foo
      binding
    end
  end
  C.new.foo.eval("self.class.to_s")
