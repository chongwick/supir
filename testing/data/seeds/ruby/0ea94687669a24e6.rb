      string = Marshal.load(Marshal.dump("foo"), freeze: true)
      string.should == "foo"
      string.should.frozen?

      utf8_string = "foo".encode(Encoding::UTF_8)
      string = Marshal.load(Marshal.dump(utf8_string), freeze: true)
      string.should == utf8_string
      string.should.frozen?
