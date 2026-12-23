    Module.new do
      refine(String) {def foo; "foo"; end}
      -> {
        "hello".foo
      }.should.raise(NoMethodError)
    end
