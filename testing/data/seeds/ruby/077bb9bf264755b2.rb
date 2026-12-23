      mixin_module = Module.new do
        def bar; end
      end

      foo = Object.new
      foo.singleton_class.define_method(:bar, mixin_module.instance_method(:bar))

      foo.method(:bar).owner.should == foo.singleton_class
