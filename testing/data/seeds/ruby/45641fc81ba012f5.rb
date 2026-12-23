    h = nil
    clearing = false
    key_class = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) do |_|
        if clearing
          clearing = false
          h.clear
        end
        true
      end
    end
    (0..40).each do |n|
      h = {}
      n.times { |i| h[i] = i }
      h[key_class.new] = :v
      clearing = true
      assert_nil(h.delete(key_class.new))
      assert_equal(0, h.size)
      assert_equal([], h.keys)

      h[key_class.new] = :v
      clearing = true
      assert_nil(h[key_class.new])
      assert_equal(0, h.size)
    end
