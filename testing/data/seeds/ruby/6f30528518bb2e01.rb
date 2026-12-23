    ("%010E" % -1e1020).should == "      -Inf"
    ("%010E" % 1e1020).should == "       Inf"
    ("%010E" % Float::NAN).should == "       NaN"
