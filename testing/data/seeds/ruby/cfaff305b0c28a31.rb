        ENV.delete "HOME"
        File.directory?(File.expand_path("~/")).should == true
