    key = Object.new
    m = ObjectSpace::WeakKeyMap.new
    return_value = m.delete(key) do |yielded_key|
      yielded_key.should == key
      5
    end
    return_value.should == 5
