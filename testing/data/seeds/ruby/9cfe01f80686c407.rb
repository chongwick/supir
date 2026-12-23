      struct = Struct.new(:foo).new
      struct.select.should.instance_of?(Enumerator)
