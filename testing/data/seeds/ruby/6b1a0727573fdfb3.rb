    p = Object.new

    called = []
    p.singleton_class.class_eval do
      define_method(:respond_to?) do |a, priv = false|
        called << [:respond_to?, a]
        false
      end
    end
    [[p]].flatten
    assert_equal([[:respond_to?, :to_ary]], called, '[bug:6000]')
