    set = nil
    deleting = false
    klass = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) do |other|
        if deleting
          deleting = false
          set.delete(other)
        end
        true
      end
    end
    (0..40).each do |n|
      set = Set.new(0...n)
      set << klass.new
      deleting = true
      assert_nil(set.delete?(klass.new))
      assert_equal(n, set.size)
      assert_equal((0...n).to_a, set.to_a)
    end
