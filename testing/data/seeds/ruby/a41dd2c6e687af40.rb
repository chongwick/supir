    code = <<~CODE
      10
        # some comment
        .to_s
      CODE

    eval(code).should == '10'
