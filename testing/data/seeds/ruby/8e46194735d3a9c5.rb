    obj = Object.new
    def obj.foo(key, value, extra)
    end

    -> {
      { "a" => 1 }.each_pair(&obj.method(:foo))
    }.should.raise(ArgumentError)
