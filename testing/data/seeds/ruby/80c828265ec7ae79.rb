        ENV.keys.each do |key|
          key.encoding.should == Encoding::UTF_8
        end
