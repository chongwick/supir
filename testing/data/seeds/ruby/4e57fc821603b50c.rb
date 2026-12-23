      x82 = [0x82].pack('C')
      str =  "#{x82}foo".dup.force_encoding("binary")[1..-1].encode("utf-8")
      str.should == "foo".dup.force_encoding("utf-8")
      str.encoding.should.equal?(Encoding::UTF_8)
