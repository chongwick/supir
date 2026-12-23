    c = Class.new do
      class_variable_set(:@@x, 1)
      class_eval "def self.x; @@x; end"
    end
    assert_equal 1, c.x # warm cache
    assert_equal 1, c.remove_class_variable(:@@x)
    assert_raise_with_message(NameError, /uninitialized class variable @@x/) { c.x }
