    set = nil
    resetting = false
    klass = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) do |_|
        if resetting
          resetting = false
          set.reset
        end
        false
      end
    end
    (0..40).each do |n|
      set = Set.new(0...n)
      set << klass.new << klass.new
      resetting = true
      assert_not_include(set, klass.new)
      assert_equal(n + 2, set.size)
    end
