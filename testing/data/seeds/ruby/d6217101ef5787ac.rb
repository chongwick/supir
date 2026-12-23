    Encoding.aliases.each do |aliased, original|
      Encoding.find(aliased).should == Encoding.find(original)
    end
