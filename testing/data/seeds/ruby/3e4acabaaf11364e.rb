    c = Class.new
    Module.new do
      refine c do
        called = false
        define_method(:prepend_features){called = true}
        proc{c.prepend(self)}.should.raise(TypeError)
        called.should == false
      end
    end
