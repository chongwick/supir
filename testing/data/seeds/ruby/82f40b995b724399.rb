    Module.new do
      refine(String) {def foo; 'foo'; end}
    end

    -> {"hello".foo}.should.raise(NoMethodError)
