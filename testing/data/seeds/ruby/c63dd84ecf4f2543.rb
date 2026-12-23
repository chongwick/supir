    catch :exit do
      begin
        raise "exception"
      rescue
        throw :exit
      end
    end
    $!.should == nil
