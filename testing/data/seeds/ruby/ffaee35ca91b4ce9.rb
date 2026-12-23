    klass = Class.new(Array) do
      def first = ::Kernel.eval("super")
      set_temporary_name("self=Kernel")
    end
    assert_raise_with_message(TypeError, /Module \(expected self=Kernel/) do
      klass.new.first
    end

    mod = Module.new do
      def first = ::Kernel.eval("super")

      def itself = ::Kernel.eval("super")
    end
    assert_raise_with_message(TypeError, /Module \(expected Array\)/) do
      mod.instance_method(:first).bind_call([])
    end

    # Control: Kernel is an Object, so Object methods are fine to run on it
    assert_same(Kernel, mod.instance_method(:itself).bind_call(Object.new))
