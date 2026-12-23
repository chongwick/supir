    ['', 'glark', [], Object.new, :pat].each do |arg|
      Regexp.try_convert(arg).should == nil
    end
