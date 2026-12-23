    def self.a(*c, **kw) [c, kw] end
    def self.b(*a, b) a(*a, b) end
    assert_warn(/Skipping set of ruby2_keywords flag for b \(method accepts keywords or post arguments or method does not accept argument splat\)/) do
      assert_nil(singleton_class.send(:ruby2_keywords, :b))
    end
    assert_equal([[{foo: 1}, {bar: 1}], {}], b({foo: 1}, bar: 1))

    b = ->(*a, b){a(*a, b)}
    assert_warn(/Skipping set of ruby2_keywords flag for proc \(proc accepts keywords or post arguments or proc does not accept argument splat\)/) do
      b.ruby2_keywords
    end
    assert_equal([[{foo: 1}, {bar: 1}], {}], b.({foo: 1}, bar: 1))
