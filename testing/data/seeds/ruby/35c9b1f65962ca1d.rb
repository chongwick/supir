    bug21547 = '[Bug #21547]'
    klass = Class.new(Array)
    instance = klass.new
    instance.instance_variable_set(:@a1, 1)
    instance.instance_variable_set(:@a2, 2)
    Fiber.new do
      instance.instance_variable_set(:@a3, 3)
      instance.instance_variable_set(:@a4, 4)
    end.resume
    assert_equal 4, instance.instance_variable_get(:@a4), bug21547
