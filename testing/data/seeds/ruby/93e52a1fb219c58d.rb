    p = Object.new

    called = []
    p.singleton_class.class_eval do
      define_method(:respond_to?) do |a, b, c|
        called << [:respond_to?, a, b, c]
        false
      end
    end

    msg = 'respond_to? must accept 1 or 2 arguments (requires 3)'
    assert_raise_with_message(ArgumentError, msg, '[bug:6000]') do
      [[p]].flatten
    end
