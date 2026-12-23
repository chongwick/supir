    object = BasicObject.new

    assert_equal 0, RubyVM::Shape.class_max_iv_count(BasicObject)
    8.times do |i|
      Object.instance_method(:instance_variable_set).bind_call(object, "@ivar_#{i}", i)
    end
    assert_equal 0, RubyVM::Shape.class_max_iv_count(BasicObject)

    subklass = Class.new(BasicObject)
    object = subklass.new
    assert_equal 0, RubyVM::Shape.class_max_iv_count(subklass)
    8.times do |i|
      Object.instance_method(:instance_variable_set).bind_call(object, "@ivar_#{i}", i)
    end
    assert_equal 8, RubyVM::Shape.class_max_iv_count(subklass)
