        object = Object.new
        source_object = [object]

        array = Marshal.load(Marshal.dump(source_object), freeze: true)
        array.size.should == 1
        array[0].should.frozen?
