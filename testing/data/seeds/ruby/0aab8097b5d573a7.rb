    h = (0...20).to_h { [_1, _1] }
    k = Class.new do
      define_method(:hash) { 1 }
      define_method(:eql?) { |_| h.replace({a: 1}); false }
    end
    h[k.new] = 1
    assert_nil(h[k.new])
    assert_equal({a: 1}, h)
