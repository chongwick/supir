        ENV.delete('HOME')
        Dir.home.should.start_with?('/')
        Dir.home.encoding.should == Encoding.find("filesystem")
