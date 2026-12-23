        ENV.keys.each do |key|
          key.encoding.should == Encoding.find('locale')
        end
