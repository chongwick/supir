      subclass = Class.new(IO::Buffer::Storage)
      File.open(__FILE__) do |file|
        mapping = subclass.map(file, nil, 0, IO::Buffer::READONLY)
        begin
          mapping.class.should == subclass
          mapping.should.mapped?
          mapping.should.readonly?
          mapping.get_string(0, 16).should == File.binread(__FILE__, 16)
        ensure
          mapping.free
        end
      end
