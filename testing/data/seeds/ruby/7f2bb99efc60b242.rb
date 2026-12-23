    'hello'.match(/\Gh/)[0].should == 'h'
    'hello'.match(/\Go/).should == nil
