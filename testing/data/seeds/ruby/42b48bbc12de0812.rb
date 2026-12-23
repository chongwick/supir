      [:for, :map, :string].each do |method|
        IO::Buffer.respond_to?(method).should == true
        IO::Buffer::Storage.respond_to?(method).should == true
        IO::Buffer::Slice.respond_to?(method).should == false
      end
