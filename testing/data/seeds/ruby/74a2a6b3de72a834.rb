    c = Class.new
    Module.new do
      refine c do
        called = false
        define_method(:extend_object) { called = true }
        -> {
          c.extend(self)
        }.should.raise(TypeError)
        called.should == false
      end
    end
