    xDE = [0xDE].pack('C').force_encoding('utf-8')
    str = "UTF-8 (\u{9865}} characters and hex escapes (#{xDE})"
    str.bytes.to_a.each_with_index do |byte, index|
      str.getbyte(index).should == byte
    end
