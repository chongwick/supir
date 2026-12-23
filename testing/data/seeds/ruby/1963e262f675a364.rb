        ENV.each_key do |key|
          key.encoding.should == Encoding.find('locale')
        end
