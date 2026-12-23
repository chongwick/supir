    array_first = Array.instance_method(:first)
    refinement = nil
    Module.new { refinement = refine(Array) { define_method(:foo, array_first) } }
    foo = refinement.instance_method(:foo)

    # If this were allowed, then the method owner would leave no trace
    # that this method only works on arrays, and would then allow bind_call
    # without typecheck. [Bug #22781]
    assert_raise_with_message(TypeError, "bind argument must be a subclass of Array") do
      Module.new { define_method(:foo, foo) }
    end
