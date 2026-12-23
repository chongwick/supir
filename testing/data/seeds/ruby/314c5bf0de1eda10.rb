    outside_var = 'foo'
    eval("BEGIN { var_in_begin = outside_var }; var_in_begin").should == "foo"
