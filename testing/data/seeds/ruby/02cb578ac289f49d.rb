    obj = Object.new
    def obj.foo(key, value)
    end

    -> {
      { "a" => 1 }.each_pair(&obj.method(:foo))
    }.should.raise(ArgumentError)

    -> {
      { "a" => 1 }.each_pair(&-> key, value { })
    }.should.raise(ArgumentError)
