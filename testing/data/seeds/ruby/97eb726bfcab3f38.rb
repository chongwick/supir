    object = Object.new

    assert_equal 0, RubyVM::Shape.class_max_iv_count(Object)
    8.times do |i|
      object.instance_variable_set("@ivar_#{i}", i)
    end
    assert_equal 0, RubyVM::Shape.class_max_iv_count(Object)
