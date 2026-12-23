    filename = "speccing.rb"

    -> {
      eval("if true", TOPLEVEL_BINDING, filename)
    }.should.raise(SyntaxError) { |e|
      e.path.should == filename
    }
