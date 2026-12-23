    eval("__FILE__").should == "(eval at #{__FILE__}:#{__LINE__})"
    eval("__FILE__", binding).should == "(eval at #{__FILE__}:#{__LINE__})"
    eval("__FILE__", binding, "success").should == "success"
    eval("eval '__FILE__', binding").should == "(eval at (eval at #{__FILE__}:#{__LINE__}):1)"
    eval("eval '__FILE__', binding", binding).should == "(eval at (eval at #{__FILE__}:#{__LINE__}):1)"
    eval("eval '__FILE__', binding", binding, 'success').should == "(eval at success:1)"
    eval("eval '__FILE__', binding, 'success'", binding).should == 'success'
