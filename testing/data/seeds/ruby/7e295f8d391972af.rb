    c = Class.new
    Module.new do
      refine c do
        called = false
        define_method(:append_features){called = true}
        proc{c.include(self)}.should.raise(TypeError)
        called.should == false
      end
    end
