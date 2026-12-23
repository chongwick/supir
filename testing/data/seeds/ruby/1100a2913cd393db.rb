        key = Object.new
        value = Object.new
        source_object = {key => value}

        hash = Marshal.load(Marshal.dump(source_object), freeze: true)
        hash.size.should == 1
        hash.keys[0].should.frozen?
        hash.values[0].should.frozen?
