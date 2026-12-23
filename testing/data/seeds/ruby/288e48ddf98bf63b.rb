    re = /foo|bar/
    /#{re}/.should == /(?-mix:foo|bar)/
