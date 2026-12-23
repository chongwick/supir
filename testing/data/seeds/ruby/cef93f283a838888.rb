    ("%e" % 1e1020).should == "Inf"
    ("%e" % -1e1020).should == "-Inf"
    ("%e" % -Float::NAN).should == "NaN"
    ("%e" % Float::NAN).should == "NaN"
