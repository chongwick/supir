    ENV.clear

    ENV['one'] = '1'
    ENV['two'] = '2'
    ENV['three'] = '3'

    ENV.except('one', 'three').should == { 'two' => '2' }
