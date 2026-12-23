    -> {
      eval(<<~CODE).should == nil
        "a" =~ /(.)/
        eval('$4294967296')
      CODE
    }.should complain(/warning: ('|`)\$4294967296' is too big for a number variable, always nil/)
