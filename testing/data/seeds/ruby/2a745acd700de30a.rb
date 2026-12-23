    'hello'.delete_prefix('hell').should == 'o'
    'hello'.delete_prefix('hello').should == ''
