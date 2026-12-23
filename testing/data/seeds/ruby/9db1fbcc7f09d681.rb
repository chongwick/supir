    x81 = [0x81].pack('C').force_encoding('utf-8')
    "abc\u3042#{x81}def"[1...-1].scrub.should == "bc\u3042\uFFFDde"
