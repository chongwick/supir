        ENV['HOME'] = "C:\\rubyspäc\\home"
        home = Dir.home
        home.should == "C:/rubyspäc/home"
        home.encoding.should == Encoding::UTF_8
