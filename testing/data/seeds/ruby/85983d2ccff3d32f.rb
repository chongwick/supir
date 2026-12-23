begin
    $SAFE.should == nil
    $SAFE = 42
    $SAFE.should == 42
  ensure
    $SAFE = nil
end
