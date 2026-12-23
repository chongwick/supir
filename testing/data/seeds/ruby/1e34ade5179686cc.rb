    skip "$HOME not valid directory" unless ENV['HOME'] && File.directory?(ENV['HOME'])
    Dir.exist?(File.expand_path('~')).should == true
    Dir.exist?('~').should == false
