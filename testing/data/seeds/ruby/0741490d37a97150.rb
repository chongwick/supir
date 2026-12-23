    extension, path = $LOAD_PATH.resolve_feature_path('pp')
    extension.should == :rb
    path.should.end_with?('/pp.rb')
