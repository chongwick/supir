      ("hello %s" % 195.chr).encoding.should == Encoding::BINARY
      ("hello %s".encode("shift_jis") % "wörld").encoding.should == Encoding::UTF_8
