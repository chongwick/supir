    class TrueClass
      attr_reader :spec_attr_reader
    end

    -> { true.instance_variable_set("@spec_attr_reader", "a") }.should.raise(RuntimeError)
