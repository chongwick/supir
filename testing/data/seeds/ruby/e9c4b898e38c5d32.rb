      source_object = Object.new

      object = Marshal.load(Marshal.dump(source_object), freeze: true)
      object.should.frozen?
