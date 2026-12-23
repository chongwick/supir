    name = "never_interned_singleton_method_#{rand(1 << 40)}"
    [Object.new, Object.new.tap(&:singleton_class)].each do |obj|
      e = assert_raise(NameError) {obj.singleton_method(name)}
      assert_equal(name, e.name.to_s)
      assert_include(e.message, "undefined singleton method '#{name}'")
    end
