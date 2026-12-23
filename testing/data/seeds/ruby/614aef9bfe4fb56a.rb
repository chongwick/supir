    -> {
      class nil::Foo
      end
    }.should.raise(TypeError, "nil is not a class/module")
