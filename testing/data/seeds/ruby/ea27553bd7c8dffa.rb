    a = Module.new { def method1; end }

    b = Class.new do
      include a
      protected :method1
    end

    assert_equal [:method1], b.instance_methods(false)
    assert_equal b, b.instance_method(:method1).owner
