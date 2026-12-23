    o = Object.new
    def o.define(name)
      self.class.class_eval do
        define_method(name)
      end
    end

    -> {
      o.define(:foo) { raise "not used" }
    }.should.raise(ArgumentError)
