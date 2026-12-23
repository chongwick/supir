    klass = Class.new
    object = klass.new

    assert_equal 0, RubyVM::Shape.class_max_iv_count(klass)
    8.times do |i|
      object.instance_variable_set("@ivar_#{i}", i)
    end
    assert_equal 8, RubyVM::Shape.class_max_iv_count(klass)

    subklass = Class.new(klass)
    assert_equal 8, RubyVM::Shape.class_max_iv_count(subklass)
