      begin
        # check to enabled tty
        File.open('/dev/tty') {}
      rescue Errno::ENXIO
        skip "workaround for not configured environment like OS X"
      else
        File.open('/dev/tty') { |f| f.tty? }.should == true
      end
