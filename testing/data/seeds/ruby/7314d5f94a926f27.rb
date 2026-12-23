    a = b = nil
    assert_nothing_raised do
      eval <<-END, nil, __FILE__, __LINE__+1
        a = -> do
          b = 42
        end
      END
    end
    a.call
    assert_equal(42, b)

    obj = BasicObject.new
    assert_nothing_raised do
      a = obj.instance_eval('-> a = "#{foo do end}" do end', __FILE__, __LINE__)
    end
    assert_raise_with_message(NoMethodError, /foo/) {a.call}
