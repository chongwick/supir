    c = Class.new do
      private def foo
        "public"
      end
    end

    object = c.new
    object.singleton_class.define_method(:bar, object.method(:foo))

    object.bar.should == "public"
