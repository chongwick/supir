      sym = ('big' * 100).to_sym
      Marshal.load("\004\b:\002,\001#{'big' * 100}").should == sym
