    mod = Module.new do
      def first = 0x6f56.instance_exec { super }

      def itself = proc { super }
    end

    # [Bug #22562]
    assert_raise_with_message(TypeError, /Integer \(expected Array\)/) do
      mod.instance_method(:first).bind_call([])
    end

    # `super` lands in Kernel#itself, which any object can run
    array = []
    itself_super = mod.instance_method(:itself).bind_call(array)
    obj = Object.new
    assert_same(obj, obj.instance_exec(&itself_super))

    # Control: no self switching
    assert_same(array, itself_super.call)

    # Control: `self` switched to an array subclass instance
    array_sub_instance = Class.new(Array).new
    assert_same(array_sub_instance, array_sub_instance.instance_exec(&itself_super))
