      utf8_string = "foo".encode(Encoding::UTF_8)
      Marshal.load(Marshal.dump(utf8_string), proc { |arg|
        if arg.is_a?(String)
          arg.should == utf8_string
          arg.encoding.should == Encoding::UTF_8
        end
        arg
      })
