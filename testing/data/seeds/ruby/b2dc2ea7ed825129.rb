    foo_class = Class.new do
      def bar
        "bar"
      end
    end

    mixin_module = Module.new do
      def bar
        "super_" + super
      end
    end

    foo = foo_class.new
    foo.singleton_class.define_method(:bar, mixin_module.instance_method(:bar))

    foo.bar.should == "super_bar"
