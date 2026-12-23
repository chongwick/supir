        buffer = IO::Buffer.new(4)
        slice = buffer.slice(0, 2)

        slice.free
        slice.null?.should == true
        buffer.null?.should == false

        buffer.free
