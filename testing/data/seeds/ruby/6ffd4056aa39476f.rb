    class TrueClass
      attr_writer :spec_attr_writer
    end

    -> { true.spec_attr_writer = "a" }.should.raise(FrozenError)
