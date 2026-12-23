    class TrueClass
      attr_accessor :spec_attr_accessor
    end

    -> { true.spec_attr_accessor = "a" }.should.raise(FrozenError)
