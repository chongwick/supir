    mod = Module.new do
      def first(new_self) = new_self.instance_eval("super()")
    end

    # [Bug #22562]
    assert_raise_with_message(TypeError, /Integer \(expected Array\)/) do
      mod.instance_method(:first).bind_call([], 0)
    end

    # Control: `self` switched to an array subclass instance
    array_sub = Class.new(Array).new.push(:elem)
    assert_equal(:elem, mod.instance_method(:first).bind_call([], array_sub))
