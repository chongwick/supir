      sym = Marshal.load("\004\b:\vsymbol")
      sym.should == :symbol
      sym.encoding.should == Encoding::US_ASCII
