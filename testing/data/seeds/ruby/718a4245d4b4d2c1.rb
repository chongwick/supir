    o = Object.new
    def o.define(name)
      define_singleton_method(name)
    end

    -> {
      o.define(:foo) { raise "not used" }
    }.should.raise(ArgumentError)
