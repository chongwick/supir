        source_object = Object.new
        instance_variable = Object.new
        source_object.instance_variable_set(:@a, instance_variable)

        object = Marshal.load(Marshal.dump(source_object), freeze: true)
        object.instance_variable_get(:@a).should != nil
        object.instance_variable_get(:@a).should.frozen?
