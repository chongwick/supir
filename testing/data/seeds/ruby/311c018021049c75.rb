    foo = Class.new do
      def foo
        :Foo
      end
    end

    code = Module.new do
      def foo
        :Code
      end
    end

    _ext = Module.new do
      refine foo do
        def foo; end
      end
    end

    obj = foo.new

    assert_equal :Foo, obj.foo
    foo.prepend code
    assert_equal :Code, obj.foo
