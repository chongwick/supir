    h = nil
    mutating = false
    key_class = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) do |other|
        if mutating
          mutating = false
          h.delete(other)
          h[Object.new] = 0
        end
        true
      end
    end
    (8..40).each do |n|
      h = Hash.new(capacity: 32)
      n.times { |i| h[i] = i }
      h[key_class.new] = :v
      mutating = true
      assert_nil(h[key_class.new])
      assert_equal(n + 1, h.size)

      h[key_class.new] = :v
      mutating = true
      assert_nil(h.delete(key_class.new))
      assert_equal(n + 2, h.size)
      assert_equal(h.size, h.count)
    end
