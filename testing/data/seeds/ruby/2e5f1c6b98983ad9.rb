        ENV.each_key do |key|
          key.encoding.should == Encoding::UTF_8
        end
