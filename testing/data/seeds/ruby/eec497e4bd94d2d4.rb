begin
        old_dirs = [ENV.delete('HOME'), ENV.delete('USERPROFILE'), ENV.delete('HOMEDRIVE'), ENV.delete('HOMEPATH')]

        Dir.home.should == old_dirs[1].gsub("\\", "/")
        ENV['HOMEDRIVE'] = "C:"
        ENV['HOMEPATH'] = "\\rubyspec\\home1"
        Dir.home.should == "C:/rubyspec/home1"
        ENV['USERPROFILE'] = "C:\\rubyspec\\home2"
        Dir.home.should == "C:/rubyspec/home2"
        ENV['HOME'] = "C:\\rubyspec\\home3"
        Dir.home.should == "C:/rubyspec/home3"
      ensure
        ENV['HOME'], ENV['USERPROFILE'], ENV['HOMEDRIVE'], ENV['HOMEPATH'] = *old_dirs
end
