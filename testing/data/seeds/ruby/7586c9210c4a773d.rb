    loc = method(:__id__).source_location
    if loc == nil
      loc.should == nil
    else
      loc[0].should.start_with?('<internal:')
      loc[1].should.is_a?(Integer)
    end

    loc = method(:tap).source_location
    if loc == nil
      loc.should == nil
    else
      loc[0].should.start_with?('<internal:')
      loc[1].should.is_a?(Integer)
    end
